#!/usr/bin/env node
// MATRYXO seller-privacy check (frontend demo).
// 1. Seller identity strings (company name, phone, email, GSTIN, address) may only appear in
//    seller / Customer Care / admin code and in data/companies.js.
// 2. Buyer-facing code must not import data/companies or store/staffSelectors, nor read sellerId.
// 3. The buyer-safe selector must never output seller identity or unapproved listings.
// 4. The public HTML page is reported (warning until Phase 1B changes are applied).
import { readdirSync, readFileSync, statSync } from 'node:fs'
import { dirname, join, relative } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const src = join(root, 'src')
const HTML_MUST_PASS = false // set to true in Phase 1B once the HTML diff is applied

const { SELLER_COMPANIES } = await import(pathToFileURL(join(src, 'data/companies.js')).href)
const { PRODUCTS } = await import(pathToFileURL(join(src, 'data/products.js')).href)
const { toBuyerSafeProduct, listApprovedProducts, getBuyerSafeProduct } = await import(pathToFileURL(join(src, 'store/buyerSafe.js')).href)

const sensitive = SELLER_COMPANIES.flatMap((c) => [c.name, c.phone, c.email, c.gstin, c.address]).filter(Boolean)

export function scanText(text, needles = sensitive) {
  const low = text.toLowerCase()
  return needles.filter((n) => low.includes(n.toLowerCase()))
}

const failures = []
const fail = (m) => failures.push(m)

// Self-test: the scanner must catch a planted seller name.
if (scanText(`<h1>${SELLER_COMPANIES[0].name}</h1>`).length === 0) fail('Self-test failed: scanner did not detect a planted seller name.')

// Allow-list: where seller identity is legitimately used.
const ALLOWED = ['data/companies.js', 'store/staffSelectors.js', 'portals/seller/', 'portals/care/', 'portals/admin/']
const isAllowed = (rel) => ALLOWED.some((a) => rel === a || rel.startsWith(a))

function walk(dir) {
  return readdirSync(dir).flatMap((f) => {
    const p = join(dir, f)
    return statSync(p).isDirectory() ? walk(p) : [p]
  })
}

let scanned = 0
for (const file of walk(src)) {
  if (!/\.(js|jsx|css)$/.test(file)) continue
  const rel = relative(src, file).split('\\').join('/')
  if (isAllowed(rel)) continue
  scanned += 1
  const text = readFileSync(file, 'utf8')
  const hits = scanText(text)
  if (hits.length) fail(`${rel}: contains seller identity text: ${hits.join(' | ')}`)
  if (/data\/companies|staffSelectors/.test(text)) fail(`${rel}: imports seller/staff-only data`)
  const buyerFacing = rel.startsWith('portals/buyer/') || rel.startsWith('shared/') || rel === 'store/buyerSafe.js'
  if (buyerFacing && /\bsellerId\b|SELLER_COMPANIES/.test(text)) fail(`${rel}: buyer-facing code references seller ids/companies`)
}

// Buyer-safe selector output.
const FORBIDDEN_KEYS = ['sellerId', 'seller', 'company', 'sellerName', 'phone', 'email', 'address', 'gstin']
for (const p of PRODUCTS) {
  const out = toBuyerSafeProduct(p)
  const json = JSON.stringify(out)
  for (const k of FORBIDDEN_KEYS) if (k in out) fail(`buyer-safe product ${p.id} exposes key "${k}"`)
  const hits = scanText(json)
  if (hits.length) fail(`buyer-safe product ${p.id} leaks: ${hits.join(' | ')}`)
}
const approved = listApprovedProducts()
if (approved.some((p) => ['P-201', 'P-202'].includes(p.id))) fail('buyer list contains an unapproved listing')
if (getBuyerSafeProduct('P-201') !== null) fail('getBuyerSafeProduct returned an unapproved listing')
if (approved.length === 0) fail('buyer list is empty')

// Public HTML page (Phase 1B target).
let htmlHits = []
try {
  htmlHits = scanText(readFileSync(join(root, 'public/matryxo-original.html'), 'utf8'), SELLER_COMPANIES.map((c) => c.name))
} catch { /* file missing */ }

console.log(`Privacy check: scanned ${scanned} files outside the seller/staff allow-list, ${PRODUCTS.length} products, ${approved.length} buyer-visible.`)
if (htmlHits.length) {
  const msg = `public/matryxo-original.html still names sellers: ${[...new Set(htmlHits)].join(', ')} (to be fixed by the Phase 1B diff, not applied yet)`
  if (HTML_MUST_PASS) fail(msg); else console.log(`WARN  ${msg}`)
} else {
  console.log('OK    public HTML contains no seller names.')
}
if (failures.length) {
  console.error('\nFAILED:')
  failures.forEach((f) => console.error(` - ${f}`))
  process.exit(1)
}
console.log('PASS  no seller identity leaks in code or buyer-safe data.')
