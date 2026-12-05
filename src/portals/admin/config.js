const items = [
  { path: '', label: 'Executive Overview', icon: 'dashboard', source: 'PDF: Overview + MP #1', phase: 5, bullets: ['Total users, active sellers/buyers, pending verification, approved listings, pending reviews, active deals, SLA breaches, platform activity'] },
  { path: 'users', label: 'Users & RBAC', icon: 'users', source: 'PDF: Buyer and Seller List, List of Companies, List of Logins, Role Allocation + MP #2', phase: 5, bullets: ['Tabs: users, companies, login accounts, roles and permissions', 'Account status and role allocation with confirmation modal'] },
  { path: 'kyc', label: 'KYC Verification Status', icon: 'shield', source: 'PDF: Document Submission, Approved / Unverified + MP #3', phase: 5, bullets: ['Platform-wide document submissions and statuses', 'Admin may override a document verification decision only, with confirmation modal and audit entry'] },
  { path: 'ai-pricing', label: 'AI & Pricing Rules', icon: 'sparkle', source: 'MP #4', phase: 5, bullets: ['Compatibility weights, extraction settings, pricing bands, estimate rules, external data status'] },
  { path: 'reports', label: 'Reports & CSV Export', icon: 'chart', source: 'MP #5', phase: 5, bullets: ['Sample reports and working CSV export from demo data'] },
  { path: 'settings', label: 'Platform & Premium Settings', icon: 'settings', source: 'MP #6', phase: 5, bullets: ['Premium plan names, benefits, pricing labels, feature availability'] },
  { path: 'audit', label: 'Audit Logs', icon: 'log', source: 'MP #7', phase: 5, bullets: ['Action, user/role, date, status, description'] },
  { path: 'notifications', label: 'Notifications', icon: 'bell', source: 'PDF: Notification + MP', phase: 1, bullets: ['Important platform alerts and administrative activity'] },
]

export const adminConfig = {
  portal: 'admin',
  roleLabel: 'Admin',
  mobile: 'drawer',
  homePath: '/admin',
  fallbackPath: '/admin',
  items,
  extraNav: [{ to: '/care', label: 'Customer Care Desk Access', icon: 'headset', source: 'MP #8' }],
  canAccess: () => true,
  banner: () => null,
}
