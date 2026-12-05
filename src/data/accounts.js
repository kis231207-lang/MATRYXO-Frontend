// FICTIONAL DEMO ACCOUNTS. No real people, no real authentication.
// Public password and staff password are shown on the private /demo page.
export const PUBLIC_DEMO_PASSWORD = 'Demo@1234'
export const STAFF_DEMO_PASSWORD = 'Staff@1234'

export const DEMO_ACCOUNTS = [
  { key: 'seller-pending', role: 'seller', name: 'Karthik Subramani', email: 'seller.pending@demo.matryxo.test', password: PUBLIC_DEMO_PASSWORD, companyId: 'S-11', verification: 'pending', label: 'Seller (documents pending)', demo: true },
  { key: 'seller-approved', role: 'seller', name: 'Priya Natarajan', email: 'seller.approved@demo.matryxo.test', password: PUBLIC_DEMO_PASSWORD, companyId: 'S-01', verification: 'approved', label: 'Seller (approved)', demo: true },
  { key: 'buyer-pending', role: 'buyer', name: 'Arjun Mehta', email: 'buyer.pending@demo.matryxo.test', password: PUBLIC_DEMO_PASSWORD, companyId: 'BC-06', verification: 'pending', label: 'Buyer (KYC pending)', demo: true },
  { key: 'buyer-approved', role: 'buyer', name: 'Divya Raman', email: 'buyer.approved@demo.matryxo.test', password: PUBLIC_DEMO_PASSWORD, companyId: 'BC-05', verification: 'approved', label: 'Buyer (KYC approved)', demo: true },
  { key: 'care', role: 'care', name: 'Lakshmi Iyer', email: 'care@demo.matryxo.test', password: STAFF_DEMO_PASSWORD, companyId: null, verification: 'approved', label: 'Customer Care (staff)', demo: true },
  { key: 'admin', role: 'admin', name: 'Rahul Verma', email: 'admin@demo.matryxo.test', password: STAFF_DEMO_PASSWORD, companyId: null, verification: 'approved', label: 'Admin (staff)', demo: true },
]

export const ROLE_LABEL = { seller: 'Seller', buyer: 'Buyer', care: 'Customer Care', admin: 'Admin' }
export const ROLE_HOME = { seller: '/seller', buyer: '/buyer', care: '/care', admin: '/admin' }
