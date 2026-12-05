import { useMemo, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Badge, Button, Card, Input, Modal, PageHeader, Table, Textarea, useToast } from '../../components/ui/index.js'
import './admin.css'

const seedUsers = [
  { id: 'USR-1001', name: 'Kestrel Components', email: 'buyer.demo@matryxo.test', role: 'Buyer', status: 'Active', joined: '02 Dec 2026' },
  { id: 'USR-1002', name: 'Veera Recycling Pvt Ltd', email: 'seller.demo@matryxo.test', role: 'Seller', status: 'Pending', joined: '05 Dec 2026' },
  { id: 'USR-1003', name: 'Care Desk A', email: 'care.demo@matryxo.test', role: 'Customer Care', status: 'Active', joined: '01 Dec 2026' },
  { id: 'USR-1004', name: 'Platform Administrator', email: 'admin.demo@matryxo.test', role: 'Admin', status: 'Active', joined: '01 Dec 2026' },
]
const seedKyc = [
  { id: 'KYC-S-011', company: 'Veera Recycling Pvt Ltd', role: 'Seller', documents: 'GST, PAN, Incorporation certificate', status: 'Pending review', submitted: '05 Dec 2026' },
  { id: 'KYC-B-2047', company: 'Southern Build Mart', role: 'Buyer', documents: 'GST, PAN', status: 'Correction requested', submitted: '04 Dec 2026' },
  { id: 'KYC-B-2048', company: 'Delta Industrial Supply', role: 'Buyer', documents: 'GST, PAN, Address proof', status: 'Pending review', submitted: '03 Dec 2026' },
]
const sections = {
  '': ['Executive Overview', 'Platform-wide snapshot for administration.'],
  users: ['Users & RBAC', 'Manage demo accounts, roles and access status.'],
  kyc: ['KYC Verification Status', 'Review platform-wide document status and exceptional overrides.'],
  'ai-pricing': ['AI & Pricing Rules', 'Review indicative estimate settings and external reference status.'],
  reports: ['Reports & CSV Export', 'Explore sample platform reports and export demo data.'],
  settings: ['Platform & Premium Settings', 'Configure demo plan labels and feature availability.'],
  audit: ['Audit Logs', 'Review administrative and operational actions.'],
  notifications: ['Notifications', 'Important platform alerts and administrative activity.'],
}
const tone = (v = '') => {
  const s = v.toLowerCase()
  if (['active', 'approved', 'completed', 'enabled', 'healthy'].some(x => s.includes(x))) return 'ok'
  if (['rejected', 'suspended', 'breached', 'disabled'].some(x => s.includes(x))) return 'danger'
  if (['pending', 'review', 'requested', 'warning', 'approaching'].some(x => s.includes(x))) return 'warn'
  return 'neutral'
}
function Status({ value }) { return <Badge tone={tone(value)}>{value}</Badge> }
function Metric({ label, value, detail }) { return <div className="admin-metric"><span>{label}</span><strong>{value}</strong><small>{detail}</small></div> }
function csvDownload(filename, rows) {
  if (!rows.length) return
  const keys = Object.keys(rows[0])
  const q = v => `"${String(v ?? '').replaceAll('"', '""')}"`
  const csv = [keys.map(q).join(','), ...rows.map(row => keys.map(k => q(row[k])).join(','))].join('\n')
  const url = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8;' }))
  const a = document.createElement('a'); a.href = url; a.download = filename; a.click(); URL.revokeObjectURL(url)
}

export default function AdminWorkspace() {
  const path = useLocation().pathname.split('/').filter(Boolean)[1] || ''
  const toast = useToast()
  const [users, setUsers] = useState(seedUsers)
  const [kyc, setKyc] = useState(seedKyc)
  const [audit, setAudit] = useState([{ id: 'AUD-9001', action: 'Customer Care approved listing MAT-299', actor: 'Care Desk A', role: 'Customer Care', time: '05 Dec 2026, 10:40 AM', result: 'Completed' }])
  const [query, setQuery] = useState('')
  const [role, setRole] = useState('All')
  const [selected, setSelected] = useState(null)
  const [reason, setReason] = useState('')
  const [tab, setTab] = useState('Users')
  const [premium, setPremium] = useState(true)
  const [weight, setWeight] = useState(35)
  const [external, setExternal] = useState('Available (reference only)')
  const [saved, setSaved] = useState(false)
  const [notice, setNotice] = useState('')
  const [title, description] = sections[path] || sections['']
  const filteredUsers = useMemo(() => users.filter(u => (role === 'All' || u.role === role) && Object.values(u).join(' ').toLowerCase().includes(query.toLowerCase())), [users, role, query])
  const filteredKyc = useMemo(() => kyc.filter(r => Object.values(r).join(' ').toLowerCase().includes(query.toLowerCase())), [kyc, query])
  const addAudit = action => setAudit(prev => [{ id: `AUD-${9001 + prev.length}`, action, actor: 'Platform Administrator', role: 'Admin', time: '05 Dec 2026, just now', result: 'Recorded' }, ...prev])
  const userAction = action => {
    setUsers(prev => prev.map(u => u.id === selected.id ? { ...u, status: action } : u))
    addAudit(`${action} account ${selected.id} (${selected.role})`)
    toast.show(`${selected.name}: ${action} (demo)`, 'ok'); setSelected(null)
  }
  const overrideKyc = () => {
    if (!reason.trim()) { toast.show('Enter an audit reason before overriding.', 'warn'); return }
    setKyc(prev => prev.map(r => r.id === selected.id ? { ...r, status: 'Admin override approved' } : r))
    addAudit(`Exceptional document verification override for ${selected.id}: ${reason.trim()}`)
    toast.show('Document override recorded with audit entry.', 'ok'); setSelected(null); setReason('')
  }

  if (!path) return <div className="stack admin-workspace">
    <PageHeader title={title} subtitle={description} actions={<Badge tone="info">Admin workspace · Demo</Badge>} />
    <div className="admin-metrics"><Metric label="Registered companies" value="48" detail="31 buyers · 17 sellers"/><Metric label="Active users" value="42" detail="Buyer and seller accounts"/><Metric label="Pending KYC" value={kyc.filter(x => x.status.toLowerCase().includes('pending') || x.status.toLowerCase().includes('correction')).length} detail="Operational review"/><Metric label="Approved listings" value="126" detail="Approved by Customer Care"/><Metric label="Active deals" value="18" detail="Coordination in progress"/><Metric label="SLA breaches" value="2" detail="Customer Care follow-up"/></div>
    <div className="admin-grid"><Card title="Platform health"><div className="admin-health"><div><span>Marketplace services</span><Status value="Healthy"/></div><div><span>Mock data store</span><Status value="Healthy"/></div><div><span>External market reference</span><Status value={external}/></div><div><span>Payments</span><Status value="Demo only · Disabled"/></div></div><p className="admin-note">All figures are fictional demo data. No real transactions, payments or external market requests occur.</p></Card><Card title="Administrative attention"><div className="admin-links"><Link to="/admin/kyc">Document verification exceptions <b>Review →</b></Link><Link to="/admin/users">Account and role review <b>Review →</b></Link><Link to="/care">Customer Care desk access <b>Open →</b></Link><Link to="/admin/audit">Recent audit activity <b>View →</b></Link></div></Card></div>
    <Card title="Recent administrative activity"><Table columns={[{ key: 'time', label: 'Time' }, { key: 'action', label: 'Activity' }, { key: 'actor', label: 'Actor' }, { key: 'result', label: 'Result', render: r => <Status value={r.result}/> }]} rows={audit.slice(0, 5)}/></Card>
  </div>

  if (path === 'users') return <div className="stack admin-workspace"><PageHeader title={title} subtitle={description} actions={<Button size="sm" onClick={() => csvDownload('matryxo-demo-users.csv', filteredUsers)}>Export CSV</Button>}/><Card><div className="admin-toolbar"><div className="admin-tabs">{['Users', 'Companies', 'Login accounts', 'Roles & permissions'].map(t => <button key={t} className={tab === t ? 'active' : ''} onClick={() => setTab(t)}>{t}</button>)}</div><div className="admin-filters"><Input placeholder="Search name, ID or email" value={query} onChange={e => setQuery(e.target.value)}/><select value={role} onChange={e => setRole(e.target.value)}><option>All</option><option>Buyer</option><option>Seller</option><option>Customer Care</option><option>Admin</option></select></div></div>{tab === 'Roles & permissions' ? <div className="admin-permissions">{[['Buyer', 'Browse marketplace, wishlist and cart; make deals after KYC approval'], ['Seller', 'Manage company profile and material listings after verification'], ['Customer Care', 'Review KYC, moderate listings and coordinate deals'], ['Admin', 'Platform oversight, RBAC, reports, audit and exceptional document override']].map(([r, d]) => <div key={r}><b>{r}</b><span>{d}</span></div>)}</div> : <Table columns={[{ key: 'id', label: 'Account ID' }, { key: 'name', label: tab === 'Companies' ? 'Company' : 'Name' }, { key: 'email', label: 'Email' }, { key: 'role', label: 'Role', render: r => <Status value={r.role}/> }, { key: 'status', label: 'Status', render: r => <Status value={r.status}/> }, { key: 'joined', label: 'Created' }, { key: 'actions', label: 'Actions', render: r => <Button size="sm" variant={r.status === 'Active' ? 'danger' : 'secondary'} onClick={() => setSelected({ ...r, action: r.status === 'Active' ? 'Suspend' : 'Activate' })}>{r.status === 'Active' ? 'Suspend' : 'Activate'}</Button> }]} rows={filteredUsers}/>}</Card><Modal open={Boolean(selected && selected.action)} title={`${selected?.action || ''} account?`} onClose={() => setSelected(null)} footer={<><Button variant="secondary" onClick={() => setSelected(null)}>Cancel</Button><Button variant={selected?.action === 'Suspend' ? 'danger' : 'primary'} onClick={() => userAction(selected.action)}>{selected?.action}</Button></>}><p>Confirm this demo account change for <b>{selected?.name}</b>. This action will be added to the audit log.</p></Modal></div>

  if (path === 'kyc') return <div className="stack admin-workspace"><PageHeader title={title} subtitle={description} actions={<Badge tone="warn">Listing approval remains with Customer Care</Badge>}/><div className="banner banner-info">Admin may override a document verification decision only in exceptional cases. A reason and audit entry are mandatory. Admin cannot approve marketplace listings.</div><Card><div className="admin-toolbar"><Input placeholder="Search company, reference or status" value={query} onChange={e => setQuery(e.target.value)}/><Button size="sm" variant="secondary" onClick={() => csvDownload('matryxo-demo-kyc.csv', filteredKyc)}>Export CSV</Button></div><Table columns={[{ key: 'id', label: 'Reference' }, { key: 'company', label: 'Company' }, { key: 'role', label: 'Role' }, { key: 'documents', label: 'Documents' }, { key: 'submitted', label: 'Submitted' }, { key: 'status', label: 'Status', render: r => <Status value={r.status}/> }, { key: 'actions', label: 'Exceptional action', render: r => <Button size="sm" variant="secondary" disabled={r.status === 'Admin override approved'} onClick={() => { setSelected(r); setReason('') }}>Review override</Button> }]} rows={filteredKyc}/></Card><Modal open={Boolean(selected && selected.id?.startsWith('KYC-'))} title="Exceptional document override" onClose={() => { setSelected(null); setReason('') }} footer={<><Button variant="secondary" onClick={() => { setSelected(null); setReason('') }}>Cancel</Button><Button onClick={overrideKyc}>Record override</Button></>}><p>Override the document verification status for <b>{selected?.company}</b> ({selected?.id})?</p><Textarea label="Audit reason (required)" value={reason} onChange={e => setReason(e.target.value)} placeholder="Explain the exceptional reason for this document decision" /></Modal></div>

  if (path === 'ai-pricing') return <div className="stack admin-workspace"><PageHeader title={title} subtitle={description}/><div className="banner banner-info">The AI Market Assistant is read-only. These controls are demonstration settings and do not change live prices or approve transactions.</div><Card title="Indicative estimate configuration"><div className="admin-setting"><div><b>Material compatibility weighting</b><p className="muted">Demo weighting for comparing material attributes.</p></div><strong>{weight}%</strong><input aria-label="Compatibility weighting" type="range" min="0" max="100" value={weight} onChange={e => setWeight(Number(e.target.value))}/></div><div className="admin-setting"><div><b>External market reference</b><p className="muted">Informational only; never treated as a verified live quote.</p></div><select value={external} onChange={e => setExternal(e.target.value)}><option>Available (reference only)</option><option>Unavailable</option><option>Last known reference · dated</option></select></div><p className="admin-note">Price labels remain distinct: Seller asking price · AI indicative estimate · Platform reference · External market reference.</p><Button onClick={() => { setSaved(true); addAudit('Updated AI and pricing demo configuration'); toast.show('Demo configuration saved locally.', 'ok') }}>Save demo settings</Button>{saved && <p className="admin-success">Settings saved in this demo session.</p>}</Card></div>

  if (path === 'reports') return <div className="stack admin-workspace"><PageHeader title={title} subtitle={description}/><div className="admin-metrics"><Metric label="Company registrations" value="48" detail="Sample reporting period"/><Metric label="KYC decisions" value="36" detail="Buyer and seller documents"/><Metric label="Listing submissions" value="142" detail="Moderated by Customer Care"/></div><Card title="Download sample reports"><div className="admin-report-list">{[['User and company register', users], ['KYC verification register', kyc], ['Administrative audit log', audit]].map(([name, rows]) => <div key={name}><span><b>{name}</b><small>CSV · Fictional demo data</small></span><Button size="sm" variant="secondary" onClick={() => csvDownload(`${name.toLowerCase().replaceAll(' ', '-')}.csv`, rows)}>Export CSV</Button></div>)}</div></Card></div>

  if (path === 'settings') return <div className="stack admin-workspace"><PageHeader title={title} subtitle={description}/><Card title="Premium plan (demo)"><div className="admin-setting"><div><b>Premium feature availability</b><p className="muted">Controls visibility in this demo only.</p></div><label className="admin-switch"><input type="checkbox" checked={premium} onChange={e => setPremium(e.target.checked)}/>{premium ? 'Enabled' : 'Disabled'}</label></div><div className="admin-setting"><div><b>Plan label</b><p className="muted">No billing integration.</p></div><strong>MATRYXO Premium</strong></div><div className="admin-setting"><div><b>Payment processing</b><p className="muted">No real money is collected or processed.</p></div><Status value="Disabled · Demo only"/></div><Button onClick={() => { addAudit(`Premium feature ${premium ? 'enabled' : 'disabled'} in demo settings`); toast.show('Premium demo setting saved.', 'ok') }}>Save settings</Button></Card></div>

  if (path === 'audit') return <div className="stack admin-workspace"><PageHeader title={title} subtitle={description} actions={<Button size="sm" onClick={() => csvDownload('matryxo-demo-audit.csv', audit)}>Export CSV</Button>}/><Card><Input placeholder="Search action, actor or role" value={query} onChange={e => setQuery(e.target.value)}/><div className="admin-audit">{audit.filter(a => Object.values(a).join(' ').toLowerCase().includes(query.toLowerCase())).map(a => <div key={a.id}><span><b>{a.action}</b><small>{a.id} · {a.time}</small></span><small>{a.actor} · {a.role}</small><Status value={a.result}/></div>)}</div></Card></div>

  if (path === 'notifications') return <div className="stack admin-workspace"><PageHeader title={title} subtitle={description}/><Card title="Platform alerts"><div className="admin-links"><Link to="/admin/kyc">Document verification queue <b>Review →</b></Link><Link to="/care/listings">Listing moderation <b>Customer Care →</b></Link><Link to="/care/requests">Customer Care SLA queue <b>Open →</b></Link></div></Card></div>

  return <div className="stack admin-workspace"><PageHeader title={title} subtitle={description}/><Card><p className="muted">This section is not available in the demo build.</p></Card></div>
}
