# Company Flow — Frontend (Demo)

A complete, role-based frontend for the procurement & inventory workflow:

REQUISITION → APPROVAL → LPO → SUPPLIER → GRN → INVENTORY → STOCK OUT

This is **frontend only** — all data lives in memory (React state), so refreshing
the page resets everything. It's built to be wired up to a real Node/Express +
MongoDB backend next; the `context/AppContext.jsx` file is where every API call
would eventually go (it currently just mutates local state).

## Running it

```bash
npm install
npm run dev       # http://localhost:5173
```

To build a static version you can send to anyone (no Node required to view it,
just a browser):

```bash
npm run build      # outputs to /dist
npm run preview    # serves the built version locally to check it
```

The `/dist` folder is a fully static site — open `dist/index.html` directly in
a browser, or drop the folder onto any static host (Netlify, Vercel, S3, etc).

## Demo login

There's no real auth — the login screen just lets you pick a role to see what
that role's sidebar, dashboard, and permissions look like:

- **Super Admin** — full access to every module, masters, users, audit log
- **Requester** — create requisitions, track their own status
- **General Manager** — approve / reject / send back requisitions
- **Procurement Officer** — generate LPOs from approved requisitions, manage suppliers
- **Storekeeper** — record GRNs (partial deliveries supported), manage stock, issue stock out
- **Management** — dashboards and reports only

## Try the full chain

1. Log in as **Requester** → create a new requisition.
2. Switch role to **General Manager** → approve it in Approvals.
3. Switch to **Procurement Officer** → generate an LPO, pick a supplier.
4. Switch to **Storekeeper** → record a GRN (try a partial delivery first,
   then complete it) → watch Stock update automatically.
5. Still as Storekeeper → issue a Stock Out → try issuing more than available
   stock to see the block in action.
6. Open the requisition again from any role to see the full document timeline.

## Project structure

```
src/
  context/AppContext.jsx   — all shared state + business logic (the "backend" for now)
  data/seed.js              — mock items, suppliers, departments, users, requisitions
  layouts/AppLayout.jsx     — role-aware sidebar + topbar
  components/               — Badge, DataTable, Modal, Timeline, KpiCard, etc.
  pages/
    dashboard/               role-aware dashboard
    requisitions/            list, new form, detail (+ approve/reject/timeline)
    approvals/                approval queue
    lpo/                      purchase order list + detail, generate from requisition
    grn/                      goods received, partial delivery support
    inventory/                stock levels + movement history
    stockout/                 issue stock, blocks over-issue
    masters/                  items, suppliers, departments
    users/                    user management, roles & permissions matrix
    reports/                  requisition / LPO / inventory / financial reports
    audit/                    audit log
    settings/                 static settings panel
```

## Stack

React 19 + Vite, React Router (hash routing, so it works from a plain static
file too), Tailwind CSS, lucide-react icons. No backend, no database yet —
that's the natural next step once the client signs off on this UI.

## Business rules already enforced in the UI

- A requisition cannot go to procurement until it's approved.
- LPOs can only be generated from approved requisitions.
- GRN supports partial deliveries; the LPO status reflects "Partially Received"
  until everything ordered has arrived.
- Only accepted GRN quantities increase stock.
- Stock Out cannot exceed available stock.
- Every action that changes a document's status is written to the audit log.
- Every document keeps a full timeline (created → submitted → approved → …).
