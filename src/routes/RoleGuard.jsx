import { Navigate, useLocation } from 'react-router-dom'
import { canEnterPortal, homeFor } from '../auth/access.js'
import { useStore } from '../store/useStore.js'

// Frontend-only guard for the demo. Not real security.
export default function RoleGuard({ portal, loginPath, children }) {
  const { account } = useStore()
  const location = useLocation()
  if (!account) return <Navigate to={loginPath} replace state={{ from: location.pathname }} />
  if (!canEnterPortal(account.role, portal)) return <Navigate to={homeFor(account.role)} replace />
  return children
}
