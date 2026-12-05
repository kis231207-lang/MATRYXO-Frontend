// Browser-local DEMO storage only. This is not a backend.
export const STATE_KEY = 'matryxo-demo-v1'
export const SESSION_KEY = 'matryxo-session-v1'

export function readJson(key) {
  try { const raw = window.localStorage.getItem(key); return raw ? JSON.parse(raw) : null } catch { return null }
}
export function writeJson(key, value) {
  try { window.localStorage.setItem(key, JSON.stringify(value)) } catch { /* storage may be blocked */ }
}
export function removeKey(key) {
  try { window.localStorage.removeItem(key) } catch { /* ignore */ }
}
