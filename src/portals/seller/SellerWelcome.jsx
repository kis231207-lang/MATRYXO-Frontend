import { Badge, Card } from '../../components/ui/index.js'
import { getSellerCompany, listingCountsByStatus } from '../../store/staffSelectors.js'

export default function SellerWelcome({ account }) {
  const company = account.companyId ? getSellerCompany(account.companyId) : null
  const counts = company ? listingCountsByStatus(company.id) : null
  return (
    <Card title={`Welcome, ${account.name}`}>
      <dl className="kv-list">
        <div><dt>Company</dt><dd>{company ? company.name : 'Not added yet'}</dd></div>
        <div><dt>Documentation status</dt><dd><Badge tone={account.verification === 'approved' ? 'ok' : 'warn'}>{account.verification === 'approved' ? 'Approved' : 'Pending'}</Badge></dd></div>
        {counts && <div><dt>Listings by status (demo)</dt><dd>{Object.entries(counts).map(([k, v]) => `${k}: ${v}`).join(' · ')}</dd></div>}
      </dl>
    </Card>
  )
}
