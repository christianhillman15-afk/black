# LaunchLeads

A polished, production-quality web app for **local lead generation & campaign management** — built for agencies and local service businesses that target customers by city and service radius.

The design is inspired by the client-setup flow shown in the original brief (Client Name → State → City → Radius → Services) and grows it into a complete product: a marketing site, a portfolio dashboard, client management, a lead pipeline, and the elevated client-details form.

## Highlights

- **Marketing landing page** — hero with a live product preview, feature grid, how-it-works, animated stats, product showcase with charts, testimonials, and pricing.
- **App dashboard** — KPI cards, leads/conversions and ad-spend charts, lead-source breakdown, top-clients table, and a live lead feed.
- **Clients** — searchable, filterable client cards with per-client performance metrics.
- **New client form** — the centerpiece from the brief (Client Name, State, City, Radius, Description) with validation, dependent city dropdown, a live reach estimate, and a coverage visualization.
- **Leads** — a kanban-style pipeline grouped by stage.
- **Settings** — workspace preferences and a one-click demo-data reset.

Client data you create is persisted to `localStorage`, so the demo feels real across reloads. Use **Settings → Reset demo data** to restore the sample workspace.

## Tech stack

| Area | Choice |
| --- | --- |
| Framework | React 18 + TypeScript |
| Build tool | Vite 5 |
| Styling | Tailwind CSS 3 (custom design tokens) |
| Animation | Framer Motion |
| Charts | Recharts |
| Icons | Lucide |
| Routing | React Router 6 |

The bundle is code-split by route, and the charting library is lazy-loaded so the landing page stays lean on first paint.

## Getting started

```bash
npm install      # install dependencies
npm run dev      # start the dev server at http://localhost:5173
```

Then open the printed local URL. The marketing site lives at `/` and the product app at `/app`.

## Available scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite dev server with hot reload. |
| `npm run build` | Type-check and produce an optimized production build in `dist/`. |
| `npm run preview` | Serve the production build locally. |
| `npm run lint` | Type-check the project without emitting. |

## Project structure

```
src/
  components/
    marketing/     # landing-page sections (Hero, Features, Pricing, …)
    app/           # dashboard shell (Sidebar, Topbar, layout)
    ui/            # form field primitives
  pages/
    Landing.tsx    # marketing site
    app/           # Dashboard, Clients, ClientForm, Leads, Settings
  lib/
    data.ts        # types + sample data (states, cities, clients, leads)
    store.ts       # localStorage-backed client store + React hook
    utils.ts       # formatting helpers
```

## Notes

Sample metrics, testimonials, and client records are illustrative demo content. Swap in real data (or wire the client store up to an API) when moving toward production.
