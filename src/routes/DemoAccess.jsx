import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { PUBLIC_DEMO_PASSWORD, STAFF_DEMO_PASSWORD } from '../data/accounts.js'
import { homeFor } from '../auth/access.js'
import { Badge, Button, Card, DemoBadge, Modal, PageHeader } from '../components/ui/index.js'
import { useStore } from '../store/useStore.js'

// Private demo access page. Not linked from the public Home. Every account here is FICTIONAL.
export default function DemoAccess() {
  const { state, dispatch, account } = useStore()
  const navigate = useNavigate()
  const [confirm, setConfirm] = useState(false)
  const demo = state.users.filter((u) => !u.key.startsWith('new-'))
  const created = state.users.filter((u) => u.key.startsWith('new-'))

  const enter = (u) => { dispatch({ type: 'LOGIN', key: u.key }); navigate(homeFor(u.role)) }

  return (
    <div className="center-page" style={{ alignItems: 'start' }}>
      <div className="content" style={{ maxWidth: 980 }}>
        <PageHeader
          title="MATRYXO demo access"
          subtitle="Private page for testing every role. All people, companies and data are fictional. There is no real login, backend or payment."
          actions={<><DemoBadge>DEMO ONLY</DemoBadge>{account && <Button variant="ghost" size="sm" onClick={() => dispatch({ type: 'LOGOUT' })}>Sign out ({account.name})</Button>}</>}
        />
        <div className="banner banner-info" style={{ marginBottom: 16 }}>
          <span>Public demo password: <strong>{PUBLIC_DEMO_PASSWORD}</strong> &nbsp;·&nbsp; Staff demo password: <strong>{STAFF_DEMO_PASSWORD}</strong>. Staff sign in at <strong>/staff</strong>.</span>
        </div>
        <div className="demo-grid">
          {demo.map((u) => (
            <Card key={u.key}>
              <div className="row wrap" style={{ marginBottom: 8 }}><DemoBadge /><Badge tone={u.verification === 'approved' ? 'ok' : 'warn'}>{u.verification === 'approved' ? 'Approved' : 'Pending'}</Badge></div>
              <h3>{u.label}</h3>
              <p className="muted" style={{ fontSize: 14, margin: '4px 0 2px' }}>{u.name}</p>
              <p style={{ fontSize: 13, wordBreak: 'break-all' }}>{u.email}</p>
              <Button block style={{ marginTop: 12 }} onClick={() => enter(u)}>Open this portal</Button>
            </Card>
          ))}
        </div>
        <div className="row wrap" style={{ marginTop: 20, justifyContent: 'space-between' }}>
          <span className="muted" style={{ fontSize: 14 }}>Self-registered demo accounts: {created.length}. New valid emails on the public Login become pending demo accounts.</span>
          <Button variant="ghost" onClick={() => setConfirm(true)}>Reset demo data</Button>
        </div>
      </div>
      <Modal open={confirm} title="Reset demo data?" onClose={() => setConfirm(false)} footer={<><Button variant="ghost" onClick={() => setConfirm(false)}>Cancel</Button><Button variant="danger" onClick={() => { dispatch({ type: 'RESET_DEMO' }); setConfirm(false) }}>Reset</Button></>}>
        <p>This restores all sample data and removes self-registered demo accounts. You will be signed out.</p>
      </Modal>
    </div>
  )
}
