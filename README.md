<div align="center">

<img src="app/icon.svg" alt="Logo" width="88" height="88" />

# Warehouse Management System

**Stock, orders, delivery, debts and payments for a food wholesale company, in one web app.**

Arabic first (right to left) with full English, light and dark themes, and two installable phone apps.

[![Next.js](https://img.shields.io/badge/Next.js-16-000000?logo=nextdotjs&logoColor=white)](https://nextjs.org)
[![React](https://img.shields.io/badge/React-19-149ECA?logo=react&logoColor=white)](https://react.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-strict-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss&logoColor=white)](https://tailwindcss.com)

### [▶ Open the live demo](https://aljumaily1212.github.io/warehouse-management-system/)

No sign-up: choose **Log in**, then press any demo person.

[Screenshots](#screenshots) · [Try it](#try-it) · [Features](#features) · [How it is built](#how-it-is-built)

</div>

<br />

![The warehouse map: two warehouses in 3D with how full each one is](docs/screenshots/warehouse-map.webp)

## About

A food wholesaler sells to shops from two warehouses, through sales reps who visit them. The work ran on paper and
Excel: stock expired on the shelves, reps sold items that had run out, and nobody knew exactly what each shop owed.

This app puts all of that in one place, and each person sees only their own part. In the interface the company
is called **Al-Nahrain** (النهرين).

**This repository is the front end, my part of the project.** It runs completely on its own: a demo backend inside
the browser follows the same business rules, so you can try everything without a server. The real backend (Django and
PostgreSQL) is a separate project and is not included here.

| | |
|---|---|
| **Office and warehouse app** | 51 screens: a side menu on a computer, a bottom bar on a phone |
| **Shop owners' phone app** | Order, follow the delivery, pay, chat with support |
| **Reps' phone app** | The day's route, orders without internet, QR scanning, cash collection |
| **Seven jobs** | Manager, accountant, warehouse keeper, warehouse staff, sales rep, delivery rep, shop owner |

## Screenshots

<table>
  <tr>
    <td width="50%">
      <img src="docs/screenshots/manager-decisions.webp" alt="The manager's decisions for today" />
      <p align="center"><b>Today's decisions</b>: what waits for the manager</p>
    </td>
    <td width="50%">
      <img src="docs/screenshots/dashboard.webp" alt="The dashboard" />
      <p align="center"><b>Dashboard</b>: sales, debts, profit and alerts</p>
    </td>
  </tr>
  <tr>
    <td width="50%">
      <img src="docs/screenshots/packing-hall-dark-arabic.webp" alt="The packing hall in Arabic and dark theme" />
      <p align="center"><b>Packing hall</b>: orders on the warehouse plan (Arabic, dark)</p>
    </td>
    <td width="50%">
      <img src="docs/screenshots/account-file-arabic.webp" alt="A customer's account file in Arabic" />
      <p align="center"><b>Account file</b>: a shop's invoices and payments (Arabic)</p>
    </td>
  </tr>
  <tr>
    <td width="50%">
      <img src="docs/screenshots/advanced-settings.webp" alt="The advanced settings" />
      <p align="center"><b>Advanced settings</b>: permissions, fields and rules</p>
    </td>
    <td width="50%">
      <img src="docs/screenshots/landing.webp" alt="The public landing page" />
      <p align="center"><b>Landing page</b></p>
    </td>
  </tr>
</table>

<table>
  <tr>
    <td width="25%">
      <img src="docs/screenshots/shop-app-products.webp" alt="Shop app: products" />
      <p align="center"><b>Shop app</b>: products</p>
    </td>
    <td width="25%">
      <img src="docs/screenshots/shop-app-tracking.webp" alt="Shop app: the delivery and its code" />
      <p align="center"><b>Shop app</b>: the delivery</p>
    </td>
    <td width="25%">
      <img src="docs/screenshots/driver-app-home.webp" alt="Reps' app: home" />
      <p align="center"><b>Reps' app</b>: home</p>
    </td>
    <td width="25%">
      <img src="docs/screenshots/driver-app-deliveries.webp" alt="Reps' app: deliveries" />
      <p align="center"><b>Reps' app</b>: deliveries</p>
    </td>
  </tr>
</table>

## Try it

**In the browser:** open the [live demo](https://aljumaily1212.github.io/warehouse-management-system/) and choose **Log in**. **Everything runs on sample data
kept in your own browser**: no backend, no sign-up, and nothing you change affects anyone else.

**On your computer:** you need [Node.js](https://nodejs.org) 22 or newer.

```bash
git clone https://github.com/aljumaily1212/warehouse-management-system.git
cd warehouse-management-system
npm install
cp .env.example .env
npm run dev
```

Then open http://localhost:3000. It is the same demo.

The login page has a one-tap button for each demo person. You can also type the phone number, with the password `123456`:

| Enter as | Phone | Opens on |
|---|---|---|
| Manager | `07801000001` | Today's decisions |
| Accountant | `07801000007` | Account file |
| Warehouse keeper, main warehouse | `07801000002` | Packing hall |
| Warehouse keeper, second warehouse | `07801000003` | Packing hall |
| Warehouse staff | `07801000010` | Home |
| Rep, sales and delivery | `07801000004` | The day's route |
| Rep, sales only | `07801000005` | The day's route |
| Rep, delivery only | `07801000011` | Deliveries |
| Shop owner | `07812345601` | Shop |

**A five-minute tour**, with one browser tab per person. A new tab opens as the last person who logged in, so choose
**Log out** there first (it logs out that tab only), then pick the next person.

1. Enter as the **shop owner**, add two items to the bag and send the order.
2. In a second tab, enter as the **accountant** and approve it. The page updates by itself when the order arrives.
3. In a third tab, enter as the **warehouse keeper** and prepare the order in the packing hall.
4. Enter as a **delivery rep** and open Deliveries: the shipment needs the shop's 4-digit code and a photo.
5. Enter as the **manager** to see the day's numbers, the decisions waiting and the advanced settings.

The tabs of one browser share the same data. To start again: account menu → reset the demo data. To switch the
language or theme, use the buttons on the login page.

## Features

**Stock**
- Every delivery from a supplier is a batch with its own expiry date and cost. The earliest expiry leaves first, and
  expired stock can't be sold.
- Alerts for items that are close to expiry, below the minimum or slow to sell.
- Receiving, transfers between warehouses, and stock counts with a reason for every difference.

**Orders and delivery**
- Orders from reps, shop owners and the office. Stock is held while an order waits for approval.
- Reps can work without internet: orders wait on the phone, then are sent once, never twice.
- Shipment labels with a QR code, a delivery map with the road route, and proof of delivery with a code and a photo.

**Money**
- A debt limit for every shop. Payments go to the oldest invoice first.
- Nothing about money is deleted. A mistake is reversed, with a reason and a name.
- Returns, expenses, rep commissions, the cash each rep holds, reports, Excel export and printed receipts.

**Control without a programmer**
- The manager builds permission profiles, custom fields and "when this happens, do that" rules.
- The menu, dashboard, table columns, texts, colours and logo can be changed from inside the app.

## How it is built

| Area | Technology |
|---|---|
| Framework | Next.js 16 (App Router), React 19 |
| Language | TypeScript in strict mode |
| Styling | Tailwind CSS 4, with light and dark colour tokens and right-to-left layout |
| Data | Axios for the real API, or the demo backend in the browser |
| Live updates | WebSocket between devices, BroadcastChannel between tabs |
| Maps | MapLibre GL, OpenFreeMap, OSRM for road routes |
| Charts | Recharts |
| Scanning and labels | BarcodeDetector, jsQR, ZXing, qrcode |
| Motion, drag and drop | Motion, View Transitions, dnd-kit |
| Phone apps | Web app manifests and a service worker (PWA) |

Pages never call the network themselves. They call one `api` object, which is either the demo backend or the HTTP
client. Both have the same functions, so moving to the real server changes no page.

```mermaid
flowchart LR
  pages["Pages and components"] --> api["api<br/>lib/api"]
  api -- "demo (default)" --> mock["Demo backend<br/>business rules + browser storage"]
  api -- "real server" --> http["HTTP client<br/>REST + login token"]
  live["Live updates<br/>lib/realtime.ts"] --> pages
```

**The path of an order**

```mermaid
flowchart LR
  A["Order placed"] --> B["Approved"]
  B --> C["Packed in the warehouse"]
  C --> D["On the way<br/>QR scanned"]
  D --> E["Delivered<br/>code + photo"]
  E --> F["Invoice"]
  F --> G["Payments<br/>oldest invoice first"]
```

### Folders

```text
app/            the routes: the office app, client/ (shop owners), driver/ (reps), login, landing page
components/     the interface: ui.tsx is the design system, shell.tsx the frame around every page
lib/api/        the api switch, the HTTP client, the data types and the demo backend (mock/)
lib/            live updates, the offline queue, roles and permissions, Arabic and English
docs/           the backend contract, the live updates protocol, the phone apps' identity
```

### Good places to start reading

| File | What it shows |
|---|---|
| [`lib/api/mock/rules.ts`](lib/api/mock/rules.ts) | The business rules: batches, reservations, debts, payments, returns |
| [`lib/offline.ts`](lib/offline.ts) | The offline queue that never sends an order twice |
| [`lib/realtime.ts`](lib/realtime.ts) | The live updates client and how it reconnects |
| [`components/map/scene.tsx`](components/map/scene.tsx) | The 3D warehouse map |
| [`docs/backend.md`](docs/backend.md) | The contract I wrote for the backend: every rule, permission and endpoint |

## Quality

- Every push to `main` runs ESLint and the build with its TypeScript check, then updates the live demo
  ([workflow](.github/workflows/demo.yml)).
- Lighthouse gives 100 for accessibility, best practices and SEO on the four public pages (landing, login and the two
  phone apps' pages), with both phone and desktop settings. Measured on 26 December 2026 on a local production build.

## Scripts

| Command | What it does |
|---|---|
| `npm run dev` | The development server at http://localhost:3000 |
| `npm run build`, then `npm start` | A production build on a Next.js server |
| `npm run build:pages` | A static copy of the site in `out/`, for hosts such as Cloudflare Pages |
| `npm run build:github` | The same static copy for GitHub Pages, where the live demo runs |
| `npm run lint` | ESLint |
| `npm run realtime` | A small local WebSocket server, to try live updates between devices |

The settings are explained in [`.env.example`](.env.example). Production builds use the demo data too, unless you
set a real server in `.env.production`.

## Author

**Yasser Aljumaily**, front-end developer · [github.com/aljumaily1212](https://github.com/aljumaily1212)

All rights reserved. The code is public so you can read it and try it. Please ask before reusing it.
