import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { authenticateStaff } from '../auth/mockAuth.js'
import { homeFor } from '../auth/access.js'
import { Button, DemoBadge, Input } from '../components/ui/index.js'
import { useStore } from '../store/useStore.js'

// Private staff sign-in (Customer Care / Admin). Not linked from the public site. No role picker.
export default function StaffLogin() {
  const { state, dispatch } = useStore()
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [pw, setPw] = useState('')
  const [show, setShow] = useState(false)
  const [error, setError] = useState('')

  function submit(e) {
    e.preventDefault()
    const r = authenticateStaff(state.users, email, pw)
    if (!r.ok) { setError(r.error); return }
    setError('')
    dispatch({ type: 'LOGIN', key: r.account.key })
    navigate(homeFor(r.account.role), { replace: true })
  }

  return (
    <div className="center-page">
      <form className="auth-card stack" onSubmit={submit} noValidate>
        <div style={{ textAlign: 'center' }}>
          <span className="brand-logo">MATRYXO</span>
          <p className="muted" style={{ marginTop: 6, fontSize: 14 }}>Staff sign in</p>
        </div>
        <Input label="Email" type="email" autoComplete="username" placeholder="name@company.com" value={email} onChange={(e) => { setEmail(e.target.value); setError('') }} />
        <div className="field">
          <span className="field-label">Password</span>
          <div className="pw-wrap">
            <input className="input" type={show ? 'text' : 'password'} autoComplete="current-password" placeholder="Enter password" aria-label="Password" value={pw} onChange={(e) => { setPw(e.target.value); setError('') }} />
            <button type="button" className="pw-toggle" onClick={() => setShow((s) => !s)}>{show ? 'Hide' : 'Show'}</button>
          </div>
        </div>
        <div style={{ minHeight: 18 }} className="field-error" role="alert">{error}</div>
        <Button type="submit" block>Log in</Button>
        <p className="muted" style={{ fontSize: 13, textAlign: 'center' }}><DemoBadge>DEMO</DemoBadge> Demo staff accounts are listed on the private demo page. No real authentication.</p>
      </form>
    </div>
  )
}
