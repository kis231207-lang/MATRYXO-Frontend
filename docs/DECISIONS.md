# MATRYXO Confirmed Decisions

## Common Home and Login (existing design is preserved)
- Follow the master prompt on Common Home: remove product prices, the search bar and Search tab, Messages/Chat, and seller company names. Only document-verification notifications remain.
- Common Home is public first. Seller Login / Buyer Login cards lead to the existing Login flow, then to the portal.
- Bottom navigation on Common Home has ONLY Home and Profile. Notifications stay as the bell icon. No Search, Messages or Settings in the bottom nav.
- Existing layout stays at phone width for now. The four portals are desktop-first and responsive.
- public/matryxo-original.html is only changed after the exact diff is shown and approved (Phase 1B).

## Roles and workflow
1. Customer Care approves/rejects company documents and product listings. Admin may override DOCUMENT verification decisions only (confirmation modal + audit-log entry). Listing approval stays with Customer Care.
2. A Seller sees an anonymous verified Buyer ID and general city/state only. No buyer contact details or exact address.
3. DoD = Date of Deal.
4. Lab Approved = a badge Customer Care can set after reviewing the product passport or lab report.
5. Customer Verification (Seller Home) = the seller's own document verification status. Number of Status = listing counts grouped by status.
6. Home (Model / other details) = an individual product-detail page for each Seller listing.
7. Payment terms and preferred method appear in the cart or deal summary. The simulated payment page appears only after quotation acceptance.
8. Companies Directory is an additional Customer Care module (Buyers and Sellers tabs).
9. See Common Home bottom navigation above.
10. Illustrated placeholders are used for products without photos.
11. Fictional, clearly labelled demo accounts exist for pending/approved Seller and Buyer, Customer Care and Admin. Staff access stays private.
12. Work happens on a separate copy of the uploaded ZIP; npm install/build are run; an updated ZIP is delivered after each approved phase.

## Phase 1 plan confirmations
- Public Profile page (in the HTML, Phase 1B): guest login buttons, Notifications link, Help (FAQ only), language/dark mode/privacy/about rows.
- Portals are light mode only.
- index.html: title "MATRYXO" and Inter font link (done).
- src/App.css and template images in src/assets are left until final cleanup.
- Demo passwords: public Demo@1234, staff Staff@1234.

## Non-negotiables
No real backend, authentication, payments or external API integrations. Mock data only, clearly labelled. No page from the senior's PDF may be silently skipped.
