+++
title = "Yunshu ERP Demo"
linkTitle = "ERP Demo"
description = "An offline ERP prototype for requirements reviews. A single HTML file covers ten modules and hand-drawn SVG charts with no external dependencies."
date = 2026-09-03
weight = 40
[params]
  status = 'wip'
  stack = ["HTML","CSS","ES5 JavaScript","Inline SVG"]
  repo = ''
  demo = ''
+++

I built this **interactive front-end prototype** so people could click through the proposed workflow during a requirements review. Double-click `index.html` to run it. It needs no installation, back end or CDN. It’s intended for demos only.

## Modules

| Module | What you can try |
| --- | --- |
| Dashboard | Business KPIs, sales and profit trends, channel mix, approvals, stock alerts |
| Sales | Filter orders, view details, create orders, quote, ship and handle returns |
| Purchasing | Purchase orders, supplier performance, requisitions and the full purchasing cycle |
| Inventory | Multi-warehouse ledgers, low stock, movements and receipts |
| Manufacturing | Work orders, progress, machine utilization, bills of materials, new jobs |
| Finance | Receivables, payables, aging, collections, cash flow and invoices |
| Reports | Target attainment, category mix, product line rankings and comparisons |
| Customers | Profiles, tiers, follow-up history, health scores and customer creation |
| HR | Employee register, departmental attendance, pending tasks and onboarding |
| Settings | Organization permissions, approval flows, feature switches and role examples |

## Two deliberate choices

**Inline SVG charts.** I drew the trends, shares and rankings by hand. This prototype’s lifetime is measured in weeks. Using a chart library would add updates to every round of reviews. Simple SVGs can survive a dependency being discontinued.

**One file for demo data.** Orders, customers and materials live in `assets/app.js`, separate from the templates. The development team can connect real APIs in one place without searching a dozen pages for mock data.

## Handoff

1. Replace demo data in `assets/app.js` with API responses.
2. Split the templates into Vue or React components using the existing UI guidelines.
3. Add login, route permissions and multi-level approvals.

## Status

- [x] Interactive pages for all ten modules
- [x] Inline SVG charts with no dependencies
- [x] Separate demo data and templates
- [ ] Responsive layouts. The current design targets 1440px desktops.
- [ ] Check form labels and keyboard focus order
