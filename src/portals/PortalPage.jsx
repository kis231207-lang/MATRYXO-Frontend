import { Navigate, useParams } from 'react-router-dom'
import { Card, PageHeader, PlannedCard } from '../components/ui/index.js'
import NotificationsPage from '../shared/NotificationsPage.jsx'
import { useStore } from '../store/useStore.js'
import CareWorkspace from './care/CareWorkspace.jsx'
import AdminWorkspace from './admin/AdminWorkspace.jsx'
import SellerWorkspace from './seller/SellerWorkspace.jsx'
import './care/care.css'

// Renders one route of a portal: access check, then the page (real or clearly-labelled planned shell).
export default function PortalPage({ config, item, Welcome }) {
  const { account } = useStore()
  const params = useParams()
  if (!config.canAccess(account, item)) return <Navigate to={config.fallbackPath} replace />
  if (item.path === 'notifications') return <NotificationsPage />
  if (config.portal === 'care') return <CareWorkspace />
  if (config.portal === 'admin') return <AdminWorkspace />
  if (config.portal === 'seller') return <SellerWorkspace path={item.path} />
  const hasParam = Object.keys(params).filter((k) => k !== '*').length > 0
  return (
    <div className="stack">
      <PageHeader title={item.label} subtitle={hasParam ? `Opened for item ${Object.values(params)[0]}` : undefined} />
      {item.path === '' && Welcome && <Welcome account={account} />}
      <PlannedCard phase={item.phase} source={item.source} bullets={item.bullets} />
      {item.path === '' && <Card title="Foundation status (Phase 1A)"><p className="muted">Routing, role guards, mock data store, design system and this portal shell are in place. Pages above are added in the phase shown.</p></Card>}
    </div>
  )
}
