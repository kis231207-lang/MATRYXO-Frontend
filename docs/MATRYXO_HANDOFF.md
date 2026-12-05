# MATRYXO Handoff

## Run
```
npm install
npm run dev          # http://localhost:5173
npm run check        # lint + privacy check + production build
npm run preview      # serve the build
```
Private pages: `/demo` (demo accounts, reset) and `/staff` (Customer Care / Admin sign in). Neither is linked publicly. Accounts: docs/DEMO-ACCOUNTS.md.

## Architecture
- `public/matryxo-original.html`: approved Common Home + Login (vanilla JS). UNCHANGED in Phase 1A. Do not edit without an approved diff.
- `src/App.jsx`: providers and routes. `/` -> `routes/HomeFrame.jsx` (iframe + postMessage listener).
- `src/portals/<role>/config.js`: the nav and route map of each portal (path, label, icon, source, phase, gated, bullets). `portals/portalRoutes.jsx` builds routes from them. To build a page: replace the shell by adding a real component for that path in `PortalPage.jsx`/the route builder, then remove "Planned" status.
- `src/layouts/PortalLayout.jsx`: sidebar / bottom nav + More sheet (Seller, Buyer) / drawer (Care, Admin), bell, banner.
- `src/store/`: `StoreProvider` (context + reducer), `reducer.js` actions (LOGIN, REGISTER_AND_LOGIN, LOGOUT, MARK_READ, MARK_ALL_READ, RESET_DEMO), localStorage keys `matryxo-demo-v1` (state) and `matryxo-session-v1` (session, readable by the iframe, same origin).
- `src/auth/`: `mockAuth.js` (pure functions), `access.js` (who may enter which portal; seller pre-approval allow-list).
- `src/data/`: mock data. `companies.js` is staff/seller-side only.
- `src/components/ui/`: design-system components (import from `components/ui/index.js`).

## Seller privacy rule (important)
Buyer-facing code and the AI assistant must read products ONLY through `store/buyerSafe.js`. Never import `data/companies.js` or `store/staffSelectors.js` outside `portals/seller|care|admin`. `scripts/privacy-check.mjs` enforces this (run by `npm run check`). Add new seller identity fields to `companies.js` so they are covered automatically.

## Iframe bridge protocol (React side done; HTML side is Phase 1B)
The page posts `{ type: 'matryxo:login', role: 'seller' | 'buyer', email }` to `window.parent` with target origin = its own origin. React accepts only same-origin messages from its own iframe, ignores staff roles and invalid emails, then logs in (or creates a pending demo account) and navigates to the portal. After a successful login the session is stored in `matryxo-session-v1`.

## Deployment
`vercel.json` rewrites unknown paths to `index.html` (deep links) while serving `/matryxo-original.html`, `/images/`, `/assets/` normally.

## Next steps
1. Owner reviews Phase 1A.
2. Phase 1B: produce the HTML diff (Home first, no prices/search/messages/seller names, bottom nav Home + Profile only, Premium plans, footer, postMessage on login), owner approves, apply, enable `HTML_MUST_PASS`.
3. Phase 2 onward per docs/MATRYXO_PROJECT_STATUS.md. Update docs/REQUIREMENTS.md (re-run the generator logic) as pages are built.
4. Final cleanup: remove src/App.css and unused template assets only with owner permission.

## Conventions
JavaScript (not TypeScript). Inter only. No new dependencies without approval. Label all demo content. Do not add buttons that do nothing. Commit after each approved phase.
