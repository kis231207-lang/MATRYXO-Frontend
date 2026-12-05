import { Badge, Card } from '../../components/ui/index.js'
import { listApprovedProducts } from '../../store/buyerSafe.js'

export default function BuyerWelcome({ account }) {
  const approved = listApprovedProducts()
  return (
    <Card title={`Welcome, ${account.name}`}>
      <dl className="kv-list">
        <div><dt>KYC status</dt><dd><Badge tone={account.verification === 'approved' ? 'ok' : 'warn'}>{account.verification === 'approved' ? 'Approved' : 'Pending'}</Badge></dd></div>
        <div><dt>Make Deal</dt><dd>{account.verification === 'approved' ? 'Available' : 'Locked until KYC approval'}</dd></div>
        <div><dt>Approved listings in the marketplace (demo)</dt><dd>{approved.length}</dd></div>
      </dl>
    </Card>
  )
}
