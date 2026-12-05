import { SELLER_PENDING_ALLOWED } from '../../auth/access.js'

// Seller portal map. source: PDF = senior's pages list, MP = master prompt.
// gated: locked until Customer Care approves company documents.
const gated = (path) => !SELLER_PENDING_ALLOWED.includes(path)

const items = [
  { path: '', label: 'Dashboard', icon: 'dashboard', source: 'PDF: Seller Home Page + MP', phase: 2, primary: 1, bullets: ['Company details', 'Cards: products launched, sold, in buyer carts, waiting for review, lab approved, active deals, documentation status', 'Number of listings by status', 'Recent activity, notifications, quick actions', 'Customer Care support shortcut'] },
  { path: 'add-product', label: 'Add Product', icon: 'plus', source: 'PDF: New Product Page + MP', phase: 2, primary: 2, bullets: ['Product passport (PDF) upload', 'Basic details, family/category, quantity, quality, estimated (asking) amount', 'AI-assisted extraction with review and edit, labelled as AI-assisted', 'Validation and "Successfully added" page, then Home / Post New Product'] },
  { path: 'listings', label: 'My Listings', icon: 'box', source: 'MP', phase: 2, primary: 3, bullets: ['Status: Submitted, Under Review, Needs Correction, Approved, Rejected', 'Pause, reactivate, update quantity, mark sold out, delete', 'Customer Care comments and resubmission'] },
  { path: 'listings/:id', label: 'Product Detail', icon: 'eye', source: 'PDF: Home (Model / other details)', phase: 2, hidden: true, bullets: ['Individual product-detail page for each Seller listing', 'Model and other details, status, passport, lab-approved badge'] },
  { path: 'listings/:id/edit', label: 'Edit Material Details', icon: 'file', source: 'MP', phase: 2, hidden: true, bullets: ['Edit listing details; important changes trigger another review'] },
  { path: 'price-estimates', label: 'AI Price Estimates', icon: 'tag', source: 'MP', phase: 2, bullets: ['Seller asking price, MATRYXO AI indicative estimate and external market reference shown separately', 'Sources and dates, "External market reference currently unavailable" warning'] },
  { path: 'deals', label: 'Deals & Delivery', icon: 'deal', source: 'PDF: Notification (buyer acceptance), Delivery Location and Details + MP', phase: 2, primary: 4, bullets: ['Deal list, quotation status, confirmed quantity, delivery terms', 'Dispatch status, shipment information, delivery progress', 'Delivery location and details'] },
  { path: 'deals/:id', label: 'Deal Details', icon: 'deal', source: 'PDF: Deal Details', phase: 2, hidden: true, bullets: ['Anonymous verified Buyer ID, Date of Deal (DoD), timing', 'General buyer city/state and seller location (no buyer contact details or exact address)'] },
  { path: 'documentation', label: 'Documentation', icon: 'shield', source: 'PDF: Document Verification + MP', phase: 2, primary: 5, bullets: ['Document list and categories, PDF/image upload, preview', 'Verification status, rejection reason, expiry date, resubmission', 'Navigation to Seller Home after approval'] },
  { path: 'company-profile', label: 'Company Profile', icon: 'building', source: 'PDF: Company Details + MP', phase: 2, primary: 6, bullets: ['Registration details, GSTIN, industry, general location', 'Facilities and warehouses, authorized representative, business documents'] },
  { path: 'notifications', label: 'Notifications', icon: 'bell', source: 'PDF + MP', phase: 1, bullets: ['Company verification, listing decisions, corrections, quotation updates, deal confirmation, dispatch and delivery'] },
  { path: 'ai-assistant', label: 'AI Market Assistant', icon: 'sparkle', source: 'MP', phase: 6, bullets: ['Floating button and full page, read-only', 'Language selector (simulated)'] },
  { path: 'premium', label: 'Premium', icon: 'crown', source: 'MP', phase: 6, bullets: ['Benefits, plan comparison, plan selection, sample confirmation page'] },
  { path: 'support', label: 'Customer Care Support', icon: 'chat', source: 'PDF: Customer Care Support + MP', phase: 6, bullets: ['Human live chat and support tickets, separate from the AI assistant'] },
  { path: 'account', label: 'Profile & Settings', icon: 'settings', source: 'MP', phase: 2, bullets: ['Personal details, KYC status, addresses, notification preferences, account settings'] },
]

export const sellerConfig = {
  portal: 'seller',
  roleLabel: 'Seller',
  mobile: 'bottom',
  homePath: '/seller',
  fallbackPath: '/seller/documentation',
  items: items.map((i) => ({ ...i, gated: gated(i.path) })),
  canAccess: (account, item) => !item.gated || account.verification === 'approved',
  banner: (account) => (account.verification === 'approved' ? null
    : 'Your company verification is pending. Until Customer Care approves your documents, you can open only Documentation, Company Profile and Account Information.'),
}
