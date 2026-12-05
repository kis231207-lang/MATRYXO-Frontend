// The ONLY way buyer-facing screens (and the AI Market Assistant) may read product data.
// It never returns the seller's name, contact details, address, or internal seller id.
import { PRODUCTS } from '../data/products.js'

export function toBuyerSafeProduct(p) {
  return {
    id: p.id,
    name: p.name,
    category: p.category,
    grade: p.grade,
    purity: p.purity,
    contamination: p.contamination,
    form: p.form,
    quality: p.quality,
    quantity: p.quantity,
    unit: p.unit,
    moq: p.moq,
    askingPricePerUnit: p.askingPricePerUnit,
    location: `${p.state}, ${p.country}`,
    availability: p.availability,
    image: p.image,
    labApproved: p.labApproved,
    verifiedSeller: true,
  }
}

/** Approved listings only. */
export function listApprovedProducts() {
  return PRODUCTS.filter((p) => p.listingStatus === 'Approved').map(toBuyerSafeProduct)
}

export function getBuyerSafeProduct(id) {
  const p = PRODUCTS.find((x) => x.id === id && x.listingStatus === 'Approved')
  return p ? toBuyerSafeProduct(p) : null
}
