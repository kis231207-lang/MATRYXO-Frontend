import { Route } from 'react-router-dom'
import RoleGuard from '../routes/RoleGuard.jsx'
import NotFound from '../routes/NotFound.jsx'
import PortalLayout from '../layouts/PortalLayout.jsx'
import PortalPage from './PortalPage.jsx'
import SellerWelcome from './seller/SellerWelcome.jsx'
import BuyerWelcome from './buyer/BuyerWelcome.jsx'
import StaffWelcome from './StaffWelcome.jsx'
import { sellerConfig } from './seller/config.js'
import { buyerConfig } from './buyer/config.js'
import { careConfig } from './care/config.js'
import { adminConfig } from './admin/config.js'

const WELCOME = { seller: SellerWelcome, buyer: BuyerWelcome, care: StaffWelcome, admin: StaffWelcome }
const LOGIN_PATH = { seller: '/', buyer: '/', care: '/staff', admin: '/staff' }

function portalRoute(config) {
  return (
    <Route key={config.portal} path={config.homePath} element={<RoleGuard portal={config.portal} loginPath={LOGIN_PATH[config.portal]}><PortalLayout config={config} /></RoleGuard>}>
      {config.items.map((item) => (
        <Route key={item.path || 'index'} index={item.path === ''} path={item.path === '' ? undefined : item.path} element={<PortalPage config={config} item={item} Welcome={WELCOME[config.portal]} />} />
      ))}
      <Route path="*" element={<NotFound />} />
    </Route>
  )
}

export const portalRoutes = [sellerConfig, buyerConfig, careConfig, adminConfig].map(portalRoute)
