// The folder the site lives in, when it isn't at the root of its address: "/warehouse-management-system" on GitHub
// Pages, "" everywhere else (set at build time, see next.config.ts). Next adds it by itself to <Link>, the router
// and its own files; these two are for the addresses written by hand (pictures, plain <a>, window.location…).

export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

/** "/client" → "/warehouse-management-system/client". Other sites, data URLs and phone numbers stay as they are. */
export const withBase = (path: string) => (path.startsWith("/") && !path.startsWith("//") ? BASE_PATH + path : path);

/** The way back: a page's address as the router knows it, without the folder. */
export const withoutBase = (path: string) => (BASE_PATH && (path === BASE_PATH || path.startsWith(BASE_PATH + "/")) ? path.slice(BASE_PATH.length) || "/" : path);
