import { ROLE_HOME } from '../data/accounts.js'

/** Which roles may open which portal. Admin may open the Customer Care desk (read-only banner). */
export const PORTAL_ROLES = {
  seller: ['seller'],
  buyer: ['buyer'],
  care: ['care', 'admin'],
  admin: ['admin'],
}

export function canEnterPortal(role, portal) {
  return (PORTAL_ROLES[portal] || []).includes(role)
}

export function homeFor(role) { return ROLE_HOME[role] || '/' }

/** Pages a Seller may open BEFORE Customer Care approves the company documents. */
export const SELLER_PENDING_ALLOWED = ['documentation', 'company-profile', 'account']
