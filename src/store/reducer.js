import { DEMO_ACCOUNTS } from '../data/accounts.js'
import { SEED_NOTIFICATIONS } from '../data/notifications.js'
import { SEED_AUDIT } from '../data/audit.js'
import { buildNewAccount } from '../auth/mockAuth.js'

export function seedState() {
  return {
    users: DEMO_ACCOUNTS.map((u) => ({ ...u })),
    notifications: SEED_NOTIFICATIONS.map((n) => ({ ...n })),
    audit: SEED_AUDIT.map((a) => ({ ...a })),
    sessionKey: null,
  }
}

const stamp = () => new Date().toISOString().slice(0, 16).replace('T', ' ')

function log(state, action, who, description) {
  return [{ id: `a-${state.audit.length + 1}-${Date.now()}`, action, who, date: stamp(), status: 'Success', description }, ...state.audit]
}

export function reducer(state, action) {
  switch (action.type) {
    case 'LOGIN': {
      const u = state.users.find((x) => x.key === action.key)
      if (!u) return state
      return { ...state, sessionKey: u.key, audit: log(state, 'Login', `${u.label} (${u.name})`, 'Signed in to the demo.') }
    }
    case 'REGISTER_AND_LOGIN': {
      const acc = buildNewAccount(state.users, action.role, action.email)
      const next = { ...state, users: [...state.users, acc], sessionKey: acc.key }
      return { ...next, audit: log(next, 'Demo account created', `${acc.label} (${acc.name})`, 'Self-registered demo account created as pending.') }
    }
    case 'LOGOUT': {
      const u = state.users.find((x) => x.key === state.sessionKey)
      return { ...state, sessionKey: null, audit: u ? log(state, 'Logout', `${u.label} (${u.name})`, 'Signed out of the demo.') : state.audit }
    }
    case 'MARK_READ':
      return { ...state, notifications: state.notifications.map((n) => (n.id === action.id ? { ...n, read: true } : n)) }
    case 'MARK_ALL_READ':
      return { ...state, notifications: state.notifications.map((n) => (n.role === action.role ? { ...n, read: true } : n)) }
    case 'RESET_DEMO':
      return { ...seedState(), sessionKey: action.keepSession ? state.sessionKey : null }
    default:
      return state
  }
}
