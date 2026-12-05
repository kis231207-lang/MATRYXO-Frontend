// Frontend-only mock authentication. There is NO real login, token or backend.
import { ROLE_LABEL } from '../data/accounts.js'

const EMAIL_RE = /^\S+@\S+\.\S+$/

export function isValidEmail(v) { return EMAIL_RE.test(String(v || '').trim()) }
export function isValidPhone(v) { return /^\d{10}$/.test(String(v || '').replace(/\s/g, '')) }

export function findByEmail(users, email) {
  const e = String(email || '').trim().toLowerCase()
  return users.find((u) => u.email.toLowerCase() === e) || null
}

/** Staff sign-in: predefined Customer Care / Admin accounts only. */
export function authenticateStaff(users, email, password) {
  if (!isValidEmail(email)) return { ok: false, error: 'Enter a valid email address.' }
  if (!password) return { ok: false, error: 'Enter your password.' }
  const u = findByEmail(users, email)
  if (!u || (u.role !== 'care' && u.role !== 'admin') || u.password !== password) {
    return { ok: false, error: 'These staff details do not match. Check them and try again.' }
  }
  return { ok: true, account: u }
}

/** Public sign-in coming from the Login page: Seller or Buyer only, never staff. */
export function publicLoginPlan(users, { role, email }) {
  if (role !== 'seller' && role !== 'buyer') return { ok: false, error: 'Unknown role.' }
  if (!isValidEmail(email)) return { ok: false, error: 'Invalid email.' }
  const existing = findByEmail(users, email)
  if (existing) {
    if (existing.role === 'care' || existing.role === 'admin') {
      return { ok: false, error: 'Staff accounts cannot sign in here.' }
    }
    return { ok: true, existing }
  }
  return { ok: true, create: buildNewAccount(users, role, email) }
}

export function buildNewAccount(users, role, email) {
  const e = String(email).trim().toLowerCase()
  const name = e.split('@')[0].replace(/[._-]+/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase())
  return {
    key: `new-${users.filter((u) => u.key.startsWith('new-')).length + 1}`,
    role, name, email: e, password: '', companyId: null,
    verification: 'pending', label: `${ROLE_LABEL[role]} (self-registered demo)`, demo: true,
  }
}
