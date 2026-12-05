# MATRYXO Project Status

Last updated: 5 Dec 2026. Current state: **Phase 1A recovered; Customer Care and Admin UI implementations added in this working copy.**

## Phase map
| Phase | Scope | Status |
|---|---|---|
| 0 | Inspection report | Done |
| 1A | React foundation (routing, guards, store, design system, shells, staff/demo pages, docs, privacy check) | **Done, awaiting review** |
| 1B | Show then apply HTML diff (Common Home/Login changes + postMessage bridge) | Not started. Diff not yet produced. Needs owner approval before any HTML edit |
| 2 | Seller portal | Not started |
| 3 | Buyer portal | Not started |
| 4 | Customer Care portal | **UI implementation added in this working copy; build/browser verification pending** |
| 5 | Admin portal | **UI implementation added in this working copy; build/browser verification pending** |
| 6 | AI Assistant, Premium, final QA | Not started |

## Phase 1A completed
- react-router-dom added; routes `/`, `/staff`, `/demo`, `/seller/*`, `/buyer/*`, `/care/*`, `/admin/*`, 404.
- Role guards (admin may open /care with a banner); seller verification gate (7 pages locked until approved).
- Mock store (React context + reducer + versioned localStorage), mock auth, 6 fictional demo accounts, reset button.
- Seed data: 12 buyer-visible products plus 2 unapproved, 17 companies, notifications per role, audit seed.
- Seller-privacy boundary: buyer pages read data only through `store/buyerSafe.js`.
- Design tokens, UI kit (Button, Card, Badge, Table, Modal, Tabs, Field, Timeline, EmptyState, Spinner, Toast, DemoBadge, ProductPlaceholder, PlannedCard), responsive layouts (sidebar, bottom nav with More sheet, drawer).
- Portal shells for all pages in the PDF and master prompt (labelled "Planned for Phase N"); real pages so far: Notifications (Seller, Buyer, Admin).
- postMessage bridge on the React side (same-origin, source-checked, staff roles refused).
- vercel.json rewrites, index.html title and Inter font, index.css cleaned, 5 product photos extracted to public/images/products.
- Docs: REQUIREMENTS, DECISIONS, DEMO-ACCOUNTS, MASTER_SPEC, PROJECT_STATUS, HANDOFF.

## Test results (Phase 1A)
- `npm run lint`: 0 warnings, 0 errors. `npm run build`: passes.
- `npm run check:privacy`: PASS. Planted-leak test: fails as intended (exit 1), then clean again.
- Browser tests (Playwright, production build): 102 checks, all passed after correcting test timing. Covers Home iframe, bridge, gating, role redirects, staff login, notifications, logout, reset, and no horizontal overflow at 1440/1024/768/390px for all four portals, bottom nav/More sheet and drawers at 390px.
- App console errors: none. (Google Fonts cannot load in the offline test sandbox; Inter loads normally online.)
- `public/matryxo-original.html` checksum identical to the uploaded original.

## Phase 4 work added in this working copy
- Added `src/portals/care/CareWorkspace.jsx` and `care.css`; all 14 Customer Care navigation destinations now render a purpose-built dashboard, alert feed, queues, tables, company directory or operational workspace instead of the generic PlannedCard.
- Added local demo interactions for KYC approve/reject/correction, listing moderation and Lab Approved label, request assignment, ticket resolution, delivery confirmation, payment settlement simulation, inbox reply simulation, search and company tabs.
- Added clear mock-data and no-real-payment notices; request SLA displays status only without a countdown.
- Syntax-parsed all 52 JS/JSX source files successfully with the installed TypeScript parser. Full Vite build, lint and browser verification remain pending because dependency installation did not complete in this environment.

## Pending / known notes
- Phase 1B HTML diff not yet produced.
- The privacy check currently WARNs that the original HTML names six sellers; Phase 1B removes them, then set `HTML_MUST_PASS = true` in scripts/privacy-check.mjs.
- Bridge not testable end to end until Phase 1B (tested with simulated messages).
- Pending Seller access must be corrected to exactly Company Profile, Document Upload, Verification Status and Account Information; verify `seller/config.js` and `auth/access.js` before changing.
- Phase 1B Home/Login integration remains pending; preserve the approved existing HTML and obtain owner approval for any HTML diff.
- Privacy is enforced in the UI layer; all demo data is in the JS bundle (not secure, by design for a frontend demo).
- Left for final cleanup: src/App.css, src/assets template images.


## Phase 5 work added in this working copy
- Added `src/portals/admin/AdminWorkspace.jsx` and `admin.css`; Admin routes now render purpose-built Executive Overview, Users & RBAC, KYC Verification Status, AI & Pricing Rules, Reports & CSV Export, Platform & Premium Settings, Audit Logs and Notifications views.
- Added demo account activation/suspension with confirmation modal and audit entries; KYC document override requires an explicit reason and records an audit entry. Admin UI explicitly states that listing approval remains with Customer Care.
- Added sample reporting metrics, CSV exports, demo pricing controls, premium visibility toggle and Customer Care Desk link. No real billing, payment, external pricing calls or backend actions are implemented.
- Updated `PortalPage.jsx` to render the Admin workspace instead of planned placeholders.
- Syntax-parsed all 53 JS/JSX source files successfully. Full Vite build, lint and browser verification remain pending because dependency installation did not complete in this environment.
