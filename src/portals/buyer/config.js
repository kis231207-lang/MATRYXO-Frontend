const items = [
  { path: '', label: 'Dashboard', icon: 'dashboard', source: 'PDF: Buyer Home Page + MP', phase: 3, primary: 1, bullets: ['Requirements related to the company (input field) and products related to the company (display)', 'Procurement summary, active deals, pending quotations, orders, deliveries, wishlist, recent activity, quick actions'] },
  { path: 'marketplace', label: 'Marketplace', icon: 'store', source: 'MP', phase: 3, primary: 2, bullets: ['Approved listings only, advanced filters, Verified Seller badge, general state/country location', 'Seller identity is never shown'] },
  { path: 'marketplace/:id', label: 'Product Details', icon: 'box', source: 'PDF: Product Details Page, Passport + MP', phase: 3, hidden: true, bullets: ['Specifications, product passport (no seller identity), asking price, AI estimate, external reference', 'Add to Wishlist, Add to Cart, Compare'] },
  { path: 'compare', label: 'Compare', icon: 'compare', source: 'MP', phase: 3, bullets: ['Up to three products side by side'] },
  { path: 'compatibility', label: 'Compatibility', icon: 'shield', source: 'MP', phase: 3, bullets: ['Two-stage matching, match percentage, passed/failed checks, warnings, evidence level, demo labelling'] },
  { path: 'requirements', label: 'Procurement Requirements', icon: 'clipboard', source: 'PDF: Requirement Details + MP', phase: 3, bullets: ['Material family, grade, composition, purity, contamination limit, form, quantity, delivery, process, mandatory requirements, date'] },
  { path: 'requests', label: 'Material Requests', icon: 'list', source: 'MP', phase: 3, bullets: ['Submitted requests and their status'] },
  { path: 'quotations', label: 'Quotations', icon: 'quote', source: 'MP', phase: 3, bullets: ['Accept, reject or request changes; payment page opens only after acceptance'] },
  { path: 'cart', label: 'Cart', icon: 'cart', source: 'PDF: Add to Cart, Payment details + MP', phase: 3, primary: 3, bullets: ['Quantity within MOQ and available stock, estimated total', 'Payment terms and preferred method in the cart or deal summary', 'Cart is kept after KYC approval'] },
  { path: 'wishlist', label: 'Wishlist', icon: 'heart', source: 'MP', phase: 3, bullets: ['Save, remove, open, select for comparison'] },
  { path: 'make-deal', label: 'Make Deal', icon: 'deal', source: 'PDF: Make Deal Page + MP', phase: 3, bullets: ['Available only after KYC approval', 'Creates a deal request for Customer Care'] },
  { path: 'deals', label: 'Deals', icon: 'deal', source: 'PDF: Deal Details + MP', phase: 3, bullets: ['Deal list and status'] },
  { path: 'deals/:id', label: 'Deal Details', icon: 'deal', source: 'PDF: Deal Details', phase: 3, hidden: true, bullets: ['Date of Deal (DoD), timing, locations, status; no seller identity'] },
  { path: 'orders', label: 'Orders & Delivery', icon: 'truck', source: 'MP', phase: 3, primary: 4, bullets: ['Tracking timeline, delivery confirmation, issue reporting'] },
  { path: 'orders/:id', label: 'Order Details', icon: 'truck', source: 'MP', phase: 3, hidden: true, bullets: ['Order timeline and shipment information'] },
  { path: 'payment/:id', label: 'Payment (demo)', icon: 'lock', source: 'MP', phase: 3, hidden: true, bullets: ['Simulated payment page after quotation acceptance: success and failure screens, no real payment'] },
  { path: 'kyc', label: 'KYC Verification', icon: 'shield', source: 'PDF: Document Verification + MP', phase: 3, primary: 5, bullets: ['Document categories, upload, preview, status, rejection reasons, resubmission'] },
  { path: 'company-profile', label: 'Company Profile', icon: 'building', source: 'MP', phase: 3, bullets: ['Company details; important edits trigger re-verification'] },
  { path: 'ai-assistant', label: 'AI Market Assistant', icon: 'sparkle', source: 'MP', phase: 6, bullets: ['Read-only search, compare, explain, recommend; never reveals seller identity'] },
  { path: 'support', label: 'Human Support', icon: 'chat', source: 'MP', phase: 6, bullets: ['Human live chat and support tickets, separate from the AI assistant'] },
  { path: 'notifications', label: 'Notifications', icon: 'bell', source: 'MP', phase: 1, bullets: ['KYC, quotations, deals, orders, delivery, settlement'] },
  { path: 'premium', label: 'Premium', icon: 'crown', source: 'MP', phase: 6, bullets: ['Benefits, plan comparison, plan selection, sample confirmation page'] },
  { path: 'account', label: 'Profile & Settings', icon: 'settings', source: 'MP', phase: 3, bullets: ['Personal details, business addresses, notification preferences, account settings'] },
]

export const buyerConfig = {
  portal: 'buyer',
  roleLabel: 'Buyer',
  mobile: 'bottom',
  homePath: '/buyer',
  fallbackPath: '/buyer',
  items,
  canAccess: () => true, // browse-before-verification: only Make Deal / transactions are locked (Phase 3)
  banner: (account) => (account.verification === 'approved' ? null
    : 'KYC is pending. You can browse, compare, save and fill your cart. Make Deal unlocks after Customer Care approves your documents.'),
}
