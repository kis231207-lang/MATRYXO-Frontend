import { useMemo, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Badge, Button, Card, Input, Modal, PageHeader, Table, Textarea, useToast } from '../../components/ui/index.js'
import { BUYER_COMPANIES, SELLER_COMPANIES } from '../../data/companies.js'

const seed = {
  'buyer-kyc': [
    { id: 'KYC-B-2046', name: 'Kestrel Components', type: 'Buyer', submitted: '05 Dec 2026', documents: 'GST, PAN, Address proof', status: 'Pending review' },
    { id: 'KYC-B-2047', name: 'Southern Build Mart', type: 'Buyer', submitted: '04 Dec 2026', documents: 'GST, PAN', status: 'Correction requested' },
    { id: 'KYC-B-2048', name: 'Delta Industrial Supply', type: 'Buyer', submitted: '03 Dec 2026', documents: 'GST, PAN, Address proof', status: 'Pending review' },
  ],
  'seller-kyc': [
    { id: 'KYC-S-011', name: 'Veera Recycling Pvt Ltd', type: 'Seller', submitted: '05 Dec 2026', documents: 'GST, PAN, Incorporation certificate', status: 'Pending review' },
    { id: 'KYC-S-012', name: 'East Coast Materials', type: 'Seller', submitted: '04 Dec 2026', documents: 'GST, PAN, Address proof', status: 'Pending review' },
  ],
  listings: [
    { id: 'MAT-301', name: 'Aluminium ingots – secondary grade', company: 'Sri Devi Metals Pvt Ltd', category: 'Metals', quantity: '12 MT', submitted: '05 Dec 2026', status: 'Under review', lab: 'Not tested' },
    { id: 'MAT-302', name: 'Copper wire scrap', company: 'Kaveri Alloys', category: 'Metals', quantity: '4 MT', submitted: '04 Dec 2026', status: 'Under review', lab: 'Lab report uploaded' },
    { id: 'MAT-303', name: 'Rubber sheets – reclaimed', company: 'Polyfab Industries', category: 'Polymers', quantity: '8 MT', submitted: '03 Dec 2026', status: 'Correction requested', lab: 'Not tested' },
  ],
  requests: [
    { id: 'REQ-8101', buyer: 'Buyer B-2041', material: 'Aluminium ingots', quantity: '5 MT', received: '10:20 AM', sla: 'Approaching', owner: 'Care Desk A', status: 'Contact pending' },
    { id: 'REQ-8102', buyer: 'Buyer B-2043', material: 'Rubber sheets', quantity: '2 MT', received: '09:45 AM', sla: 'Breached', owner: 'Care Desk B', status: 'Follow-up needed' },
    { id: 'REQ-8103', buyer: 'Buyer B-2045', material: 'Steel coils', quantity: '10 MT', received: '11:05 AM', sla: 'On Track', owner: 'Unassigned', status: 'New request' },
  ],
  deals: [
    { id: 'DEAL-5201', buyer: 'Buyer B-2041', material: 'Aluminium ingots', quantity: '5 MT', dod: '04 Dec 2026', stage: 'Quotation shared', status: 'In progress' },
    { id: 'DEAL-5202', buyer: 'Buyer B-2043', material: 'Rubber sheets', quantity: '2 MT', dod: '03 Dec 2026', stage: 'Order confirmed', status: 'In progress' },
  ],
  outreach: [
    { id: 'OUT-101', seller: 'Seller S-01', material: 'Aluminium ingots', attempt: '05 Dec 2026, 10:40 AM', outcome: 'Connected – availability confirmed', next: 'Prepare quotation' },
    { id: 'OUT-102', seller: 'Seller S-04', material: 'Rubber sheets', attempt: '05 Dec 2026, 09:55 AM', outcome: 'No answer', next: 'Retry later' },
  ],
  quotations: [
    { id: 'QUO-7001', buyer: 'Buyer B-2041', material: 'Aluminium ingots', quantity: '5 MT', value: '₹8,75,000', sent: '05 Dec 2026', response: 'Awaiting buyer' },
    { id: 'QUO-7002', buyer: 'Buyer B-2043', material: 'Rubber sheets', quantity: '2 MT', value: '₹1,20,000', sent: '04 Dec 2026', response: 'Revision requested' },
  ],
  deliveries: [
    { id: 'ORD-9001', buyer: 'Buyer B-2043', material: 'Rubber sheets', dispatch: '04 Dec 2026', carrier: 'Demo Logistics', tracking: 'DL-DEMO-401', status: 'In transit' },
    { id: 'ORD-9002', buyer: 'Buyer B-2041', material: 'Aluminium ingots', dispatch: '—', carrier: 'Not assigned', tracking: '—', status: 'Preparing dispatch' },
  ],
  payments: [
    { id: 'PAY-3001', deal: 'DEAL-5202', amount: '₹1,20,000', method: 'Demo bank transfer', date: '04 Dec 2026', status: 'Evidence submitted' },
    { id: 'PAY-3002', deal: 'DEAL-5201', amount: '₹8,75,000', method: 'Not selected', date: '—', status: 'Awaiting buyer action' },
  ],
  tickets: [
    { id: 'TKT-4101', requester: 'Buyer B-2043', subject: 'Request quotation revision', priority: 'High', updated: '05 Dec 2026', status: 'Open' },
    { id: 'TKT-4102', requester: 'Seller S-04', subject: 'Document upload assistance', priority: 'Normal', updated: '04 Dec 2026', status: 'In progress' },
    { id: 'TKT-4103', requester: 'Buyer B-2045', subject: 'Delivery status clarification', priority: 'Normal', updated: '03 Dec 2026', status: 'Resolved' },
  ],
  inbox: [
    { id: 'CHAT-101', requester: 'Buyer B-2041', topic: 'Material availability enquiry', last: 'Can you confirm the revised quantity?', assigned: 'Care Desk A', status: 'Waiting for care' },
    { id: 'CHAT-102', requester: 'Seller S-01', topic: 'Quotation coordination', last: 'We can supply the requested lot.', assigned: 'Care Desk B', status: 'Open' },
  ],
}

const pageMeta = {
  alerts: { title: 'Alert Feed', description: 'Operational alerts and work requiring Customer Care attention.' },
  'buyer-kyc': { title: 'Buyer KYC Queue', description: 'Review buyer company documents and record a human verification decision.' },
  'seller-kyc': { title: 'Seller KYC Queue', description: 'Review seller company documents before marketplace access is enabled.' },
  listings: { title: 'Listing Moderation', description: 'Inspect submitted material details and approve listings only after human review.' },
  requests: { title: 'Buyer Requests & 2-hour SLA', description: 'Coordinate buyer requests. SLA is shown as a status only; no countdown is displayed.' },
  deals: { title: 'Deals & DoD Desk', description: 'Coordinate deal stages and record the Date of Deal (DoD).' },
  outreach: { title: 'Seller Outreach Log', description: 'Record simulated seller contact attempts and outcomes.' },
  quotations: { title: 'Quotations', description: 'Prepare and coordinate official quotations with buyers and sellers.' },
  deliveries: { title: 'Deliveries', description: 'Track dispatch, shipment details and delivery confirmation in the demo.' },
  payments: { title: 'Payments & Evidence', description: 'Record sample payment states and evidence. No real money is processed.' },
  tickets: { title: 'Support Tickets', description: 'Manage support requests and keep a visible status history.' },
  inbox: { title: 'Live Care Inbox', description: 'Human Customer Care is the communication bridge; buyers and sellers do not contact each other directly.' },
  companies: { title: 'Companies Directory', description: 'View registered buyer and seller company details for operational support.' },
}

const statusTone = (value = '') => {
  const v = value.toLowerCase()
  if (['approved', 'resolved', 'on track', 'delivered', 'success', 'confirmed'].some((x) => v.includes(x))) return 'ok'
  if (['breached', 'rejected', 'high', 'overdue'].some((x) => v.includes(x))) return 'danger'
  if (['pending', 'approaching', 'review', 'progress', 'waiting', 'requested', 'transit', 'open', 'new'].some((x) => v.includes(x))) return 'warn'
  return 'neutral'
}

function Metric({ label, value, hint, tone = 'info' }) {
  return <div className="care-metric"><span>{label}</span><strong>{value}</strong><small className={`care-metric-hint ${tone}`}>{hint}</small></div>
}

function Status({ value }) { return <Badge tone={statusTone(value)}>{value}</Badge> }

export default function CareWorkspace() {
  const location = useLocation()
  const path = location.pathname.split('/').filter(Boolean)[1] || ''
  const toast = useToast()
  const [rows, setRows] = useState(seed)
  const [query, setQuery] = useState('')
  const [tab, setTab] = useState('buyers')
  const [selected, setSelected] = useState(null)
  const [decision, setDecision] = useState('')
  const [note, setNote] = useState('')

  const title = path ? (pageMeta[path]?.title || 'Customer Care') : 'Operations Dashboard'
  const description = path ? pageMeta[path]?.description : 'Your daily operational overview across verification, listings, requests, deals and support.'
  const list = rows[path] || []
  const filtered = useMemo(() => list.filter((r) => Object.values(r).join(' ').toLowerCase().includes(query.toLowerCase())), [list, query])

  const openAction = (row, action) => { setSelected(row); setDecision(action); setNote('') }
  const completeAction = () => {
    if (!selected) return
    const nextStatus = decision === 'Approve' ? 'Approved' : decision === 'Reject' ? 'Rejected' : decision === 'Request correction' ? 'Correction requested' : decision === 'Resolve' ? 'Resolved' : decision === 'Assign' ? 'Assigned to you' : decision === 'Confirm delivery' ? 'Delivered' : decision === 'Mark paid' ? 'Settled (demo)' : decision === 'Send reply' ? 'Reply sent' : decision === 'Update status' ? note || selected.status : decision
    setRows((current) => ({ ...current, [path]: (current[path] || []).map((r) => r.id === selected.id ? { ...r, status: decision === 'Lab Approved' ? r.status : nextStatus, lab: decision === 'Lab Approved' ? 'Lab Approved' : r.lab, owner: decision === 'Assign' ? 'Assigned to current desk' : r.owner, response: r.response ? nextStatus : r.response, stage: r.stage ? nextStatus : r.stage, note: note || r.note } : r) }))
    toast.show(`${selected.id}: ${nextStatus} (demo)`, 'ok')
    setSelected(null)
  }

  if (!path) {
    return <div className="stack care-workspace">
      <PageHeader title={title} subtitle={description} actions={<Badge tone="info">Customer Care workspace</Badge>} />
      <div className="care-metrics-grid">
        <Metric label="Buyer verification" value="3" hint="2 need review" />
        <Metric label="Seller verification" value="2" hint="Pending documents" />
        <Metric label="Listings waiting" value="3" hint="Human review required" />
        <Metric label="Active requests" value="3" hint="1 SLA breached" tone="danger" />
        <Metric label="Active deals" value="2" hint="Coordination ongoing" />
        <Metric label="Open tickets" value="2" hint="1 high priority" tone="warn" />
      </div>
      <div className="care-dashboard-grid">
        <Card title="Priority work queue" action={<Link to="/care/alerts">View alert feed</Link>}>
          <div className="care-queue-list">
            <Link to="/care/buyer-kyc"><span><b>Buyer KYC review</b><small>2 buyer applications need review</small></span><Badge tone="warn">Review</Badge></Link>
            <Link to="/care/seller-kyc"><span><b>Seller KYC review</b><small>2 seller applications waiting</small></span><Badge tone="warn">Review</Badge></Link>
            <Link to="/care/listings"><span><b>Listing moderation</b><small>3 material listings need human review</small></span><Badge tone="warn">Review</Badge></Link>
            <Link to="/care/requests"><span><b>Buyer request SLA</b><small>One request is marked breached</small></span><Badge tone="danger">Attention</Badge></Link>
            <Link to="/care/tickets"><span><b>Support tickets</b><small>Two tickets remain open or in progress</small></span><Badge tone="info">Open</Badge></Link>
          </div>
        </Card>
        <Card title="Operational snapshot">
          <div className="care-snapshot"><div><span>Quotation coordination</span><b>2 active</b></div><div><span>Delivery updates</span><b>2 shipments</b></div><div><span>Payment evidence</span><b>2 records</b></div><div><span>Live inbox</span><b>2 conversations</b></div></div>
          <div className="banner banner-info care-note">All names, companies, transactions and amounts shown here are fictional demo data. No real payment or external communication occurs.</div>
        </Card>
      </div>
      <Card title="Recent operational activity"><Table columns={[{ key: 'time', label: 'Time' }, { key: 'activity', label: 'Activity' }, { key: 'owner', label: 'Assigned to' }, { key: 'status', label: 'Status', render: (r) => <Status value={r.status} /> }]} rows={[{ id: 1, time: '11:05 AM', activity: 'New buyer material request received', owner: 'Unassigned', status: 'New request' }, { id: 2, time: '10:40 AM', activity: 'Seller availability confirmed', owner: 'Care Desk A', status: 'Completed' }, { id: 3, time: '09:45 AM', activity: 'Buyer request passed SLA threshold', owner: 'Care Desk B', status: 'Breached' }]} /></Card>
    </div>
  }

  if (path === 'alerts') {
    const alerts = [
      { id: 'ALT-01', title: 'Buyer request SLA breached', detail: 'REQ-8102 needs immediate follow-up', time: '09:45 AM', priority: 'High', route: '/care/requests' },
      { id: 'ALT-02', title: 'Seller verification awaiting review', detail: 'KYC-S-011 · Veera Recycling Pvt Ltd', time: '10:15 AM', priority: 'Normal', route: '/care/seller-kyc' },
      { id: 'ALT-03', title: 'New material listing submitted', detail: 'MAT-301 · Aluminium ingots', time: '10:30 AM', priority: 'Normal', route: '/care/listings' },
      { id: 'ALT-04', title: 'Support ticket needs response', detail: 'TKT-4101 · Quotation revision', time: '10:50 AM', priority: 'High', route: '/care/tickets' },
    ]
    return <div className="stack care-workspace"><PageHeader title={title} subtitle={description} /><Card title="Alert feed"><div className="care-alert-list">{alerts.map((a) => <div className="care-alert" key={a.id}><div className="care-alert-icon"><span>!</span></div><div className="grow"><b>{a.title}</b><p className="muted">{a.detail}</p><small className="muted">{a.time} · {a.id}</small></div><Status value={a.priority} /><Link className="btn btn-secondary btn-sm" to={a.route}>Open queue</Link></div>)}</div></Card></div>
  }

  if (path === 'companies') {
    const companies = tab === 'buyers' ? BUYER_COMPANIES : SELLER_COMPANIES
    const companyRows = companies.filter((c) => `${c.name} ${c.id} ${c.city} ${c.state} ${c.verification}`.toLowerCase().includes(query.toLowerCase()))
    return <div className="stack care-workspace"><PageHeader title={title} subtitle={description} /><Card><div className="care-toolbar"><div className="tabs"><button className={`tab${tab === 'buyers' ? ' on' : ''}`} onClick={() => setTab('buyers')}>Buyers ({BUYER_COMPANIES.length})</button><button className={`tab${tab === 'sellers' ? ' on' : ''}`} onClick={() => setTab('sellers')}>Sellers ({SELLER_COMPANIES.length})</button></div><div className="care-search"><Input placeholder="Search company or location" value={query} onChange={(e) => setQuery(e.target.value)} /></div></div><Table columns={[{ key: 'id', label: 'Company ID' }, { key: 'name', label: 'Company' }, { key: 'industry', label: 'Industry' }, { key: 'city', label: 'City' }, { key: 'state', label: 'State' }, { key: 'verification', label: 'Verification', render: (r) => <Status value={r.verification} /> }]} rows={companyRows} /></Card></div>
  }

  const columns = Object.keys(list[0] || {}).filter((k) => k !== 'id').map((key) => ({ key, label: key.replace(/([A-Z])/g, ' $1').replace(/^./, (s) => s.toUpperCase()), render: (r) => ['status', 'sla', 'priority', 'response', 'stage', 'lab'].includes(key) ? <Status value={r[key]} /> : r[key] }))
  columns.unshift({ key: 'id', label: 'Reference' })
  columns.push({ key: 'actions', label: 'Actions', render: (r) => <div className="row wrap care-row-actions"><Button size="sm" variant="ghost" onClick={() => openAction(r, 'View details')}>View</Button>{['buyer-kyc', 'seller-kyc'].includes(path) && <><Button size="sm" onClick={() => openAction(r, 'Approve')}>Approve</Button><Button size="sm" variant="ghost" onClick={() => openAction(r, 'Request correction')}>Correction</Button><Button size="sm" variant="danger" onClick={() => openAction(r, 'Reject')}>Reject</Button></>}{path === 'listings' && <><Button size="sm" onClick={() => openAction(r, 'Approve')}>Approve</Button><Button size="sm" variant="ghost" onClick={() => openAction(r, 'Lab Approved')}>Lab badge</Button><Button size="sm" variant="danger" onClick={() => openAction(r, 'Reject')}>Reject</Button></>}{path === 'requests' && <Button size="sm" onClick={() => openAction(r, 'Assign')}>Assign</Button>}{path === 'tickets' && <Button size="sm" onClick={() => openAction(r, 'Resolve')}>Resolve</Button>}{path === 'deliveries' && <Button size="sm" onClick={() => openAction(r, 'Confirm delivery')}>Confirm delivery</Button>}{path === 'payments' && <Button size="sm" onClick={() => openAction(r, 'Mark paid')}>Mark settled</Button>}{path === 'inbox' && <Button size="sm" onClick={() => openAction(r, 'Send reply')}>Reply</Button>}{path === 'quotations' && <Button size="sm" onClick={() => openAction(r, 'Update status')}>Update</Button>}</div> })

  return <div className="stack care-workspace">
    <PageHeader title={title} subtitle={description} actions={<Badge tone="info">Mock data · no backend</Badge>} />
    <Card>
      <div className="care-toolbar"><div className="care-search"><Input placeholder="Search by reference, company, material or status" value={query} onChange={(e) => setQuery(e.target.value)} /></div><div className="row wrap"><span className="muted">{filtered.length} records</span>{path === 'outreach' && <Button size="sm" onClick={() => toast.show('Outreach entry form is simulated in this demo.', 'info')}>+ Log attempt</Button>}{path === 'quotations' && <Button size="sm" onClick={() => toast.show('Quotation composer will be connected in the next workflow pass.', 'info')}>+ Prepare quotation</Button>}</div></div>
      {path === 'requests' && <div className="banner banner-info care-note">SLA is displayed using On Track, Approaching or Breached only. No countdown timer is used.</div>}
      {path === 'payments' && <div className="banner banner-warn care-note">Demo only: payment status and evidence are simulated. This screen cannot transfer or receive money.</div>}
      <Table columns={columns} rows={filtered} empty="No matching records. Try another search." />
    </Card>
    <Modal open={Boolean(selected)} title={`${decision}: ${selected?.id || ''}`} onClose={() => setSelected(null)} footer={<><Button variant="ghost" onClick={() => setSelected(null)}>Cancel</Button>{decision !== 'View details' && <Button onClick={completeAction}>Confirm demo action</Button>}</>}>
      {selected && <div className="stack"><p className="muted">Review the selected record. This action changes only local demo state.</p><dl className="care-detail-list">{Object.entries(selected).map(([key, value]) => <div key={key}><dt>{key.replace(/([A-Z])/g, ' $1')}</dt><dd>{value}</dd></div>)}</dl>{decision !== 'View details' && <Textarea label={decision === 'Reject' || decision === 'Request correction' ? 'Reason / note' : 'Internal note'} placeholder="Enter a short note for this demo action" value={note} onChange={(e) => setNote(e.target.value)} />}</div>}
    </Modal>
  </div>
}
