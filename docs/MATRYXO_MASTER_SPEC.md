# MATRYXO Master Spec (condensed)

Condensed from the owner's full master prompt, the senior's "MATRYXO - pages list" PDF, and the confirmed decisions in DECISIONS.md. The owner's original master prompt text remains the authoritative source. PDF = source for required pages/modules. Master prompt = source for design and functionality.

## Product
MATRYXO is an industrial B2B by-product marketplace. Four roles: Seller, Buyer, Customer Care, Admin. Frontend demonstration only: React + Vite + JavaScript, mock data and browser-local demo storage, no backend, no real authentication, no real payments, no invented live market data. Fictional companies and people only.

## Existing assets (preserve)
`public/matryxo-original.html` holds the approved Common Home and Login. `src/App.jsx` loads it in an iframe. Do not recreate it. Changes only via an approved diff (Phase 1B).

## Design system
Inter only. Primary #155EEF, background #F5F7FB, cards #FFFFFF, dark navy text, light grey borders, muted grey secondary text. Clean, premium B2B SaaS look, not a generic admin template. Rounded cards/buttons, simple line icons, consistent tables/forms/badges/modals, subtle hover only. Desktop-first. Seller/Buyer: sidebar on desktop, bottom nav on mobile. Admin/Care: sidebar on desktop, drawer on mobile. No horizontal overflow.

## Common Home (public)
Header: logo, Premium entry, bell. Moving carousel with indicators, Seller Login card, Buyer Login card, How It Works, product showcase (image, name, category, quality, quantity), Premium benefits, footer with contact info. NEVER: prices, search bar, Message/Chat, Admin/Staff login, AI assistant, seller identity. Bell shows only document-verification notices. Bottom nav: Home and Profile only.

## Login and access
Public login: email verification, phone verification, password, forgot password, clear messages. Staff (Customer Care, Admin) use a separate private route; no staff role selection for public users; public registration can never pick staff roles. Mock predefined accounts.

## Seller portal
Must complete company verification first. Before approval only Company Profile, Document Upload, Verification Status, account information. Then: Dashboard (launched, sold, in buyer carts, waiting review, lab approved, active deals, documentation status, listing counts by status), Add Product (detailed form, AI-assisted extraction clearly labelled, never auto-approves), Edit, My Listings (pause, reactivate, quantity, sold out, delete; statuses Submitted, Under Review, Needs Correction, Approved, Rejected), per-listing Product Detail, AI Price Estimates (seller asking price, AI indicative estimate, external market reference kept separate; warning "External market reference currently unavailable"), Deals & Delivery, Documentation, Company Profile, Notifications, Profile & Settings, AI Market Assistant, Premium, Customer Care Support.

## Buyer portal
Browse-before-verification: can browse, view, compare (max 3), use AI assistant, wishlist, cart. KYC required for Make Deal and transactions. Marketplace shows approved listings only, never seller identity (only "Verified Seller", general state/country). Filters: name, category, grade, purity, quality, quantity, location, availability. Cart rules: quantity >= MOQ and <= available, estimated total, message "Final price will be confirmed by Customer Care through the official quotation." Cart is kept after KYC approval. Compatibility engine (hard constraints, then weighted score: material 30%, grade/quality 25%, process 15%, quantity 10%, logistics 10%, availability 10%; demo results labelled). Procurement Requirements form, Material Requests, Quotations, Orders & Delivery, Deal Details, KYC, Company Profile, AI Assistant, Human Support, Notifications, Profile & Settings.

## Deal workflow
Marketplace -> Product Details -> Cart -> Make Deal -> Customer Care coordination -> Quotation -> Buyer decision (accept / reject / request changes) -> Order -> demo payment (success and failure screens) -> Delivery tracking -> Settlement. Delivery: Confirm Delivery or Report Issue (missing, damaged, incorrect goods).

## Seller privacy (strict)
Buyers never see seller company name/profile/contact/phone/email/exact address. Applies to cards, details, comparison, AI answers, wishlist, cart, notifications. Customer Care is the bridge. Sellers see only an anonymous verified Buyer ID and general city/state.

## AI Market Assistant (Seller and Buyer portals)
Floating button + full page. Read-only: search, compare (up to 3), explain, recommend. Never adds to cart, creates deals, edits listings or accounts, starts quotations. Separates seller asking price, AI indicative estimate, external market reference (with sources/dates). Never invents live prices. English default; simulated language selector (Tamil, Hindi, others). Never reveals seller identity to buyers.

## Human Customer Care Support
Separate from the AI assistant: live chat and support tickets with history and status.

## Customer Care portal (14 modules)
Operations Dashboard, Alert Feed, Buyer KYC Queue, Seller KYC Queue, Listing Moderation, Buyer Requests & 2-hour SLA (status only: On Track, Approaching, Breached; no countdown), Deals & DoD Desk, Seller Outreach Log, Quotations, Deliveries, Payments & Evidence, Support Tickets, Live Care Inbox, plus Companies Directory (approved addition).

## Admin portal (8 modules)
Executive Overview, Users & RBAC (users, companies, logins, roles, permissions), KYC Verification Status (document override only, with confirmation modal and audit entry), AI & Pricing Rules, Reports & CSV Export (working CSV from demo data), Platform & Premium Settings, Audit Logs, Customer Care Desk Access (opens /care as a separate portal). Sensitive changes need a confirmation modal.

## Premium
Appears on Common Home, Seller and Buyer portals: benefits, plan comparison, plan selection, sample confirmation. Admin edits plan names, benefits, pricing labels, feature availability. No real subscription.

## Notifications
Common Home: verification only. Buyer/Seller/Care/Admin: role-appropriate, important updates only.

## Quality rules
Every visible control must work or be a clearly labelled simulation. Clear empty, loading, success and error states. No console errors. Build must pass. Test every portal, restriction, privacy rule, cart rule, workflow and mobile layout.

## Delivery process
Phased: 1 foundation, 2 Seller, 3 Buyer, 4 Customer Care, 5 Admin, 6 AI/Premium/QA. Updated ZIP after each approved phase. Wait for owner approval between phases.
