import { useEffect, useMemo, useReducer } from 'react'
import { StoreContext } from './context.js'
import { reducer, seedState } from './reducer.js'
import { readJson, writeJson, removeKey, STATE_KEY, SESSION_KEY } from './storage.js'

function init() {
  const base = seedState()
  const saved = readJson(STATE_KEY)
  const sess = readJson(SESSION_KEY)
  const users = saved && Array.isArray(saved.users) ? saved.users : base.users
  const state = {
    users,
    notifications: saved && Array.isArray(saved.notifications) ? saved.notifications : base.notifications,
    audit: saved && Array.isArray(saved.audit) ? saved.audit : base.audit,
    sessionKey: null,
  }
  if (sess && users.some((u) => u.key === sess.accountKey)) state.sessionKey = sess.accountKey
  return state
}

export function StoreProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, undefined, init)

  useEffect(() => {
    writeJson(STATE_KEY, { users: state.users, notifications: state.notifications, audit: state.audit })
    if (state.sessionKey) {
      const u = state.users.find((x) => x.key === state.sessionKey)
      writeJson(SESSION_KEY, { accountKey: state.sessionKey, role: u ? u.role : null })
    } else {
      removeKey(SESSION_KEY)
    }
  }, [state])

  const value = useMemo(() => {
    const account = state.users.find((u) => u.key === state.sessionKey) || null
    return { state, dispatch, account }
  }, [state])

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>
}
