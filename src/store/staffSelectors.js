// Seller / Customer Care / Admin side selectors. Buyer-facing code must not import this file.
import { PRODUCTS } from '../data/products.js'
import { SELLER_COMPANIES, BUYER_COMPANIES } from '../data/companies.js'

export function listSellerCompanies() { return SELLER_COMPANIES }
export function listBuyerCompanies() { return BUYER_COMPANIES }
export function getSellerCompany(id) { return SELLER_COMPANIES.find((c) => c.id === id) || null }
export function getBuyerCompany(id) { return BUYER_COMPANIES.find((c) => c.id === id) || null }
export function productsForSeller(sellerId) { return PRODUCTS.filter((p) => p.sellerId === sellerId) }

/** What a Seller may see about a buyer: an anonymous verified ID and general city/state only. */
export function sellerViewOfBuyer(buyerCompanyId) {
  const b = getBuyerCompany(buyerCompanyId)
  return b ? { buyerRef: b.buyerRef, verified: b.verification === 'approved', location: `${b.city}, ${b.state}` } : null
}

export function listingCountsByStatus(sellerId) {
  const counts = { Submitted: 0, 'Under Review': 0, 'Needs Correction': 0, Approved: 0, Rejected: 0 }
  productsForSeller(sellerId).forEach((p) => { counts[p.listingStatus] = (counts[p.listingStatus] || 0) + 1 })
  return counts
}
