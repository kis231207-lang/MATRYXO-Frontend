// Role-appropriate sample notifications (FICTIONAL). Buyer-facing text must not name sellers.
// audience: 'any' | 'pending' | 'approved' (account verification state)
export const SEED_NOTIFICATIONS = [
  { id: 'n-s1', role: 'seller', audience: 'pending', kind: 'verification', title: 'Company documents under review', text: 'Customer Care is reviewing your uploaded company documents. This usually takes up to 24 hours.', time: '04 Dec 2026, 09:10', read: false },
  { id: 'n-s2', role: 'seller', audience: 'approved', kind: 'verification', title: 'Company registration approved', text: 'Your company registration is approved. You now have full access to your Seller portal.', time: '28 Nov 2026, 11:40', read: true },
  { id: 'n-s3', role: 'seller', audience: 'approved', kind: 'listing', title: 'Listing needs correction', text: 'Aluminium Dross (draft): moisture value is missing. Please update and resubmit.', time: '03 Dec 2026, 16:05', read: false },
  { id: 'n-s4', role: 'seller', audience: 'approved', kind: 'deal', title: 'Buyer accepted the quotation', text: 'Deal D-1042 for Copper Wire Scrap is confirmed with Buyer B-2041. Dispatch details are next.', time: '04 Dec 2026, 10:30', read: false },
  { id: 'n-b1', role: 'buyer', audience: 'pending', kind: 'kyc', title: 'KYC under review', text: 'Customer Care is reviewing your company documents. You can keep browsing and fill your cart meanwhile.', time: '04 Dec 2026, 08:55', read: false },
  { id: 'n-b2', role: 'buyer', audience: 'approved', kind: 'kyc', title: 'KYC approved', text: 'Your company is verified. Make Deal is now available for your saved cart.', time: '27 Nov 2026, 14:20', read: true },
  { id: 'n-b3', role: 'buyer', audience: 'approved', kind: 'quotation', title: 'Quotation received', text: 'Customer Care sent a quotation for Steel Coils (Deal D-1038). Please review and respond.', time: '04 Dec 2026, 09:45', read: false },
  { id: 'n-b4', role: 'buyer', audience: 'approved', kind: 'delivery', title: 'Delivery update', text: 'Order O-5531 is in transit. Expected delivery 06 Dec 2026.', time: '03 Dec 2026, 18:30', read: false },
  { id: 'n-c1', role: 'care', audience: 'any', kind: 'queue', title: '3 documents waiting in Seller KYC', text: 'One company has waited longer than usual for review.', time: '04 Dec 2026, 09:00', read: false },
  { id: 'n-c2', role: 'care', audience: 'any', kind: 'listing', title: '2 listings waiting for moderation', text: 'Copper Millberry (draft) and one other listing are under review.', time: '04 Dec 2026, 08:30', read: false },
  { id: 'n-c3', role: 'care', audience: 'any', kind: 'request', title: 'New buyer deal request', text: 'Buyer B-2043 requested Rubber Sheets. SLA status: Approaching.', time: '04 Dec 2026, 10:10', read: false },
  { id: 'n-c4', role: 'care', audience: 'any', kind: 'ticket', title: 'Support ticket opened', text: 'A buyer reported a delivery delay on Order O-5531.', time: '03 Dec 2026, 17:50', read: true },
  { id: 'n-a1', role: 'admin', audience: 'any', kind: 'alert', title: '1 SLA breach today', text: 'A buyer request passed its response window.', time: '04 Dec 2026, 09:20', read: false },
  { id: 'n-a2', role: 'admin', audience: 'any', kind: 'admin', title: 'Role change recorded', text: 'Customer Care user permissions were reviewed (demo entry).', time: '03 Dec 2026, 12:00', read: true },
]
