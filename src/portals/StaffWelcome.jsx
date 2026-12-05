import { Badge, Card } from '../components/ui/index.js'

export default function StaffWelcome({ account }) {
  return (
    <Card title={`Welcome, ${account.name}`}>
      <dl className="kv-list">
        <div><dt>Role</dt><dd><Badge tone="info">{account.role === 'admin' ? 'Admin' : 'Customer Care'}</Badge></dd></div>
        <div><dt>Access</dt><dd>Private staff access (demo account)</dd></div>
      </dl>
    </Card>
  )
}
