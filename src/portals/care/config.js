const items = [
  { path: '', label: 'Operations Dashboard', icon: 'dashboard', source: 'PDF: Dashboard Overview + MP #1', phase: 4, bullets: ['Pending buyer/seller verification, listings waiting, active requests, active deals, pending quotations, delivery updates, tickets', 'Drill-down: product details and registered company details (PDF)'] },
  { path: 'alerts', label: 'Alert Feed', icon: 'bell', source: 'PDF: Notification + MP #2', phase: 4, bullets: ['Operational queues, verification tasks, listing reviews, requests, support tickets'] },
  { path: 'buyer-kyc', label: 'Buyer KYC Queue', icon: 'shield', source: 'MP #3', phase: 4, group: 'Verification', bullets: ['Open and preview documents, approve, reject with reason, request corrections'] },
  { path: 'seller-kyc', label: 'Seller KYC Queue', icon: 'shield', source: 'MP #4', phase: 4, group: 'Verification', bullets: ['Same review actions for seller company documents'] },
  { path: 'listings', label: 'Listing Moderation', icon: 'box', source: 'MP #5', phase: 4, group: 'Verification', bullets: ['Inspect specs and passport, approve, reject, request correction, set Lab Approved badge, comments'] },
  { path: 'requests', label: 'Buyer Requests & 2-hour SLA', icon: 'list', source: 'MP #6', phase: 4, group: 'Deals', bullets: ['Incoming requests, contact attempts, confirmed quantity/price/terms', 'SLA status only: On Track, Approaching, Breached (no countdown)'] },
  { path: 'deals', label: 'Deals & DoD Desk', icon: 'deal', source: 'PDF: Deal Details + MP #7', phase: 4, group: 'Deals', bullets: ['Deal records, Date of Deal (DoD), convert confirmed quotations to sample orders'] },
  { path: 'outreach', label: 'Seller Outreach Log', icon: 'users', source: 'MP #8', phase: 4, group: 'Deals', bullets: ['Simulated seller contact attempts and outcomes'] },
  { path: 'quotations', label: 'Quotations', icon: 'quote', source: 'MP #9', phase: 4, group: 'Deals', bullets: ['Prepare quotations, record buyer responses, coordinate revisions'] },
  { path: 'deliveries', label: 'Deliveries', icon: 'truck', source: 'MP #10', phase: 4, group: 'Deals', bullets: ['Dispatch status, shipment info, delivery confirmation, issue handling'] },
  { path: 'payments', label: 'Payments & Evidence', icon: 'lock', source: 'MP #11', phase: 4, group: 'Deals', bullets: ['Sample payment initiation, processing, settlement, evidence records (no real payments)'] },
  { path: 'tickets', label: 'Support Tickets', icon: 'ticket', source: 'MP #12', phase: 4, group: 'Support', bullets: ['Ticket queue, status, replies'] },
  { path: 'inbox', label: 'Live Care Inbox', icon: 'inbox', source: 'PDF: CC Chat Box + MP #13', phase: 4, group: 'Support', bullets: ['Buyer and seller chat conversations handled by Customer Care'] },
  { path: 'companies', label: 'Companies Directory', icon: 'building', source: 'PDF: Buyer List, Seller List, Company Details (approved addition)', phase: 4, group: 'Directory', bullets: ['Buyers and Sellers tabs with registered company details and verification status'] },
]

export const careConfig = {
  portal: 'care',
  roleLabel: 'Customer Care',
  mobile: 'drawer',
  homePath: '/care',
  fallbackPath: '/care',
  items,
  canAccess: () => true,
  banner: (account) => (account.role === 'admin' ? 'You are viewing the Customer Care desk as Admin. Customer Care keeps its own role and navigation.' : null),
}
