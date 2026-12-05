# MATRYXO Requirements Traceability

Generated from the portal configs (src/portals/*/config.js), so it matches the routes in the code.
Source tags: **PDF** = senior's "MATRYXO - pages list", **MP** = master prompt. "Planned" pages exist as labelled shells until their phase.

## Seller portal (/seller)

| Route | Page | Source | Status |
|---|---|---|---|
| /seller | Dashboard | PDF: Seller Home Page + MP | Planned: Phase 2 |
| /seller/add-product | Add Product | PDF: New Product Page + MP | Planned: Phase 2 |
| /seller/listings | My Listings | MP | Planned: Phase 2 |
| /seller/listings/:id (detail route) | Product Detail | PDF: Home (Model / other details) | Planned: Phase 2 |
| /seller/listings/:id/edit (detail route) | Edit Material Details | MP | Planned: Phase 2 |
| /seller/price-estimates | AI Price Estimates | MP | Planned: Phase 2 |
| /seller/deals | Deals & Delivery | PDF: Notification (buyer acceptance), Delivery Location and Details + MP | Planned: Phase 2 |
| /seller/deals/:id (detail route) | Deal Details | PDF: Deal Details | Planned: Phase 2 |
| /seller/documentation | Documentation | PDF: Document Verification + MP | Planned: Phase 2 |
| /seller/company-profile | Company Profile | PDF: Company Details + MP | Planned: Phase 2 |
| /seller/notifications | Notifications | PDF + MP | Built (Phase 1A, demo notifications) |
| /seller/ai-assistant | AI Market Assistant | MP | Planned: Phase 6 |
| /seller/premium | Premium | MP | Planned: Phase 6 |
| /seller/support | Customer Care Support | PDF: Customer Care Support + MP | Planned: Phase 6 |
| /seller/account | Profile & Settings | MP | Planned: Phase 2 |

## Buyer portal (/buyer)

| Route | Page | Source | Status |
|---|---|---|---|
| /buyer | Dashboard | PDF: Buyer Home Page + MP | Planned: Phase 3 |
| /buyer/marketplace | Marketplace | MP | Planned: Phase 3 |
| /buyer/marketplace/:id (detail route) | Product Details | PDF: Product Details Page, Passport + MP | Planned: Phase 3 |
| /buyer/compare | Compare | MP | Planned: Phase 3 |
| /buyer/compatibility | Compatibility | MP | Planned: Phase 3 |
| /buyer/requirements | Procurement Requirements | PDF: Requirement Details + MP | Planned: Phase 3 |
| /buyer/requests | Material Requests | MP | Planned: Phase 3 |
| /buyer/quotations | Quotations | MP | Planned: Phase 3 |
| /buyer/cart | Cart | PDF: Add to Cart, Payment details + MP | Planned: Phase 3 |
| /buyer/wishlist | Wishlist | MP | Planned: Phase 3 |
| /buyer/make-deal | Make Deal | PDF: Make Deal Page + MP | Planned: Phase 3 |
| /buyer/deals | Deals | PDF: Deal Details + MP | Planned: Phase 3 |
| /buyer/deals/:id (detail route) | Deal Details | PDF: Deal Details | Planned: Phase 3 |
| /buyer/orders | Orders & Delivery | MP | Planned: Phase 3 |
| /buyer/orders/:id (detail route) | Order Details | MP | Planned: Phase 3 |
| /buyer/payment/:id (detail route) | Payment (demo) | MP | Planned: Phase 3 |
| /buyer/kyc | KYC Verification | PDF: Document Verification + MP | Planned: Phase 3 |
| /buyer/company-profile | Company Profile | MP | Planned: Phase 3 |
| /buyer/ai-assistant | AI Market Assistant | MP | Planned: Phase 6 |
| /buyer/support | Human Support | MP | Planned: Phase 6 |
| /buyer/notifications | Notifications | MP | Built (Phase 1A, demo notifications) |
| /buyer/premium | Premium | MP | Planned: Phase 6 |
| /buyer/account | Profile & Settings | MP | Planned: Phase 3 |

## Customer Care portal (/care)

| Route | Page | Source | Status |
|---|---|---|---|
| /care | Operations Dashboard | PDF: Dashboard Overview + MP #1 | Planned: Phase 4 |
| /care/alerts | Alert Feed | PDF: Notification + MP #2 | Planned: Phase 4 |
| /care/buyer-kyc | Buyer KYC Queue | MP #3 | Planned: Phase 4 |
| /care/seller-kyc | Seller KYC Queue | MP #4 | Planned: Phase 4 |
| /care/listings | Listing Moderation | MP #5 | Planned: Phase 4 |
| /care/requests | Buyer Requests & 2-hour SLA | MP #6 | Planned: Phase 4 |
| /care/deals | Deals & DoD Desk | PDF: Deal Details + MP #7 | Planned: Phase 4 |
| /care/outreach | Seller Outreach Log | MP #8 | Planned: Phase 4 |
| /care/quotations | Quotations | MP #9 | Planned: Phase 4 |
| /care/deliveries | Deliveries | MP #10 | Planned: Phase 4 |
| /care/payments | Payments & Evidence | MP #11 | Planned: Phase 4 |
| /care/tickets | Support Tickets | MP #12 | Planned: Phase 4 |
| /care/inbox | Live Care Inbox | PDF: CC Chat Box + MP #13 | Planned: Phase 4 |
| /care/companies | Companies Directory | PDF: Buyer List, Seller List, Company Details (approved addition) | Planned: Phase 4 |

## Admin portal (/admin)

| Route | Page | Source | Status |
|---|---|---|---|
| /admin | Executive Overview | PDF: Overview + MP #1 | Planned: Phase 5 |
| /admin/users | Users & RBAC | PDF: Buyer and Seller List, List of Companies, List of Logins, Role Allocation + MP #2 | Planned: Phase 5 |
| /admin/kyc | KYC Verification Status | PDF: Document Submission, Approved / Unverified + MP #3 | Planned: Phase 5 |
| /admin/ai-pricing | AI & Pricing Rules | MP #4 | Planned: Phase 5 |
| /admin/reports | Reports & CSV Export | MP #5 | Planned: Phase 5 |
| /admin/settings | Platform & Premium Settings | MP #6 | Planned: Phase 5 |
| /admin/audit | Audit Logs | MP #7 | Planned: Phase 5 |
| /admin/notifications | Notifications | PDF: Notification + MP | Built (Phase 1A, demo notifications) |
| /care (link) | Customer Care Desk Access | MP #8 | Built (link, Phase 1A) |

## Public side

| Item | Source | Status |
|---|---|---|
| Common Home (existing, in public/matryxo-original.html) | PDF, MP | Exists. Edits pending Phase 1B diff approval |
| Public Login (existing) | PDF, MP | Exists. Bridge to portals pending Phase 1B |
| Footer with contact information | MP | Pending Phase 1B (HTML diff) |
| Premium plan comparison and confirmation on Home | MP | Pending Phase 1B (HTML diff) |
| Private Staff Login (/staff) | PDF, MP | Built (Phase 1A) |
| Demo access (/demo) | MP | Built (Phase 1A) |
| React-side postMessage bridge | MP | Built (Phase 1A), tested with simulated messages |

## PDF line-by-line coverage

| PDF line | Where it lives |
|---|---|
| Login: email verify, phone verify, password (non-predefined user) | Existing Login (HTML) |
| Login: predefined users Customer Care, Admin | /staff (private) |
| Home: Seller/Buyer Login, Premium, How it works | Existing Home (HTML) |
| Seller: Document Verification Page / Document List / Upload PDF / Verification Page / Navigation to Home | /seller/documentation |
| Seller: Seller Home Page (company details, launched, in cart, sold, in wait, lab approved, customer verification, number of status, CC support, notification) | /seller (dashboard) + /seller/notifications + /seller/support |
| Seller: New Product Page (passport PDF, basic details, family/category, quantity, quality, estimated amount, successfully added) | /seller/add-product |
| Seller: Home (Model / other details) | /seller/listings/:id |
| Seller: Notification (buyer acceptance), Click Deal, Deal Details (buyer, DoD, timing, location) | /seller/notifications, /seller/deals, /seller/deals/:id |
| Seller: Delivery Location and Details | /seller/deals |
| Buyer: Home, Requirements input, Products related to company | /buyer |
| Buyer: Add to Cart (product details, passport, payment details), Make Deal Page | /buyer/marketplace/:id, /buyer/cart, /buyer/make-deal |
| Buyer: Document Verification, Requirement Details, Deal Details | /buyer/kyc, /buyer/requirements, /buyer/deals(/:id) |
| Customer Care: Overview, product and registered company details | /care (drill-downs) |
| Customer Care: Notification, Buyer List, Seller List, Deal Details, CC Chat Box | /care/alerts, /care/companies (Buyers/Sellers tabs), /care/deals, /care/inbox |
| Admin: Overview, Buyer and Seller List, Notification | /admin, /admin/users, /admin/notifications |
| Admin: Document Submission, Approved/Unverified | /admin/kyc |
| Admin: List of Companies, List of Logins, Role Allocation | /admin/users (tabs) |
| Roles and workflow summary | Role guards, portal shells |
