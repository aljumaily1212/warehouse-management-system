// After the static build for GitHub Pages (npm run build:github).
// The detail screens (/orders/268/, /invoices/45/…) are built once, as "_", and read the id from the address.
// Cloudflare Pages serves them with the rules in public/_redirects. GitHub Pages has no such rules: it answers
// every unknown address with 404.html. So this adds one small script to the site that does the same job:
// - 404.html shows the "_" screen when the address is a detail page (the address stays the same), and the
//   site's own "not found" page for anything else;
// - when moving between pages, the data files Next asks for (/orders/268/….txt) are read from "_".
import fs from "node:fs";
import path from "node:path";

const out = path.resolve(process.argv[2] ?? "out");
const base = process.argv[3] ?? "";

const pages = [];
/** Every page, and the folders that hold a "_" screen ("/orders", "/client/orders"…). */
function walk(dir, at = "", lists = []) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) {
      if (e.name === "_" && fs.existsSync(path.join(p, "index.html"))) lists.push(at);
      if (e.name !== "_next") walk(p, `${at}/${e.name}`, lists);
    } else if (e.name.endsWith(".html")) pages.push(p);
  }
  return lists;
}
const lists = walk(out);
if (!lists.length || !fs.existsSync(path.join(out, "404.html"))) {
  console.error("github-pages: this doesn't look like the static build");
  process.exit(1);
}

const script = `(function () {
  if (window.__detailScreens) return;
  window.__detailScreens = true;
  var base = ${JSON.stringify(base)}, lists = ${JSON.stringify(lists)};
  // "/orders/268/x.txt" -> "/orders/_/x.txt"; null for any other address.
  function screenOf(path) {
    if (path.indexOf(base + "/") !== 0) return null;
    var m = /^(.*)\\/\\d+(\\/.*)?$/.exec(path.slice(base.length));
    return m && lists.indexOf(m[1]) >= 0 ? base + m[1] + "/_" + (m[2] || "/") : null;
  }
  var ask = window.fetch;
  window.fetch = function (input, init) {
    var url = null;
    try { url = new URL(typeof input === "string" || input instanceof URL ? input : input.url, location.href); } catch (e) {}
    var to = url && url.origin === location.origin && screenOf(url.pathname);
    if (!to) return ask.call(window, input, init);
    url.pathname = to;
    return ask.call(window, url.href, init);
  };
  // Called by 404.html only.
  window.__showScreen = function () {
    ask.call(window, screenOf(location.pathname) || base + "/not-found.html").then(function (r) { return r.text(); }).then(function (html) {
      document.open();
      document.write(html);
      document.close();
    });
  };
})();
`;
fs.writeFileSync(path.join(out, "detail-screens.js"), script);

const tag = `<script src="${base}/detail-screens.js"></script>`;
for (const p of pages) {
  const html = fs.readFileSync(p, "utf8");
  if (!html.includes("<head>")) throw new Error(`github-pages: no <head> in ${p}`);
  fs.writeFileSync(p, html.replace("<head>", `<head>${tag}`));
}
fs.renameSync(path.join(out, "404.html"), path.join(out, "not-found.html"));
fs.writeFileSync(path.join(out, "404.html"), `<!DOCTYPE html><html><head><meta charset="utf-8">${tag}<script>__showScreen()</script></head><body></body></html>\n`);
console.log(`github-pages: ${pages.length} pages, detail screens in ${lists.length} folders`);
