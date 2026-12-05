import { Navigate, Route, Routes } from 'react-router-dom'
import { StoreProvider } from './store/StoreProvider.jsx'
import { ToastProvider } from './components/ui/index.js'
import HomeFrame from './routes/HomeFrame.jsx'
import StaffLogin from './routes/StaffLogin.jsx'
import DemoAccess from './routes/DemoAccess.jsx'
import NotFound from './routes/NotFound.jsx'
import { portalRoutes } from './portals/portalRoutes.jsx'

// "/" shows the approved Common Home + Login (iframe, unchanged).
// "/staff" and "/demo" are private (not linked publicly). Portals are role-guarded.
export default function App() {
  return (
    <StoreProvider>
      <ToastProvider>
        <Routes>
          <Route path="/" element={<HomeFrame />} />
          <Route path="/staff" element={<StaffLogin />} />
          <Route path="/demo" element={<DemoAccess />} />
          {portalRoutes}
          <Route path="/matryxo-original.html" element={<Navigate to="/" replace />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </ToastProvider>
    </StoreProvider>
  )
}
