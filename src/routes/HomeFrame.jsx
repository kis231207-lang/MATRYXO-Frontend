import { useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { publicLoginPlan } from '../auth/mockAuth.js'
import { homeFor } from '../auth/access.js'
import { useStore } from '../store/useStore.js'

// Hosts the approved Common Home + Login (public/matryxo-original.html) unchanged.
// Bridge: the page may post {type:'matryxo:login', role:'seller'|'buyer', email} to open a portal.
// Only same-origin messages from THIS iframe are accepted. Staff roles can never arrive this way.
export default function HomeFrame() {
  const frame = useRef(null)
  const navigate = useNavigate()
  const { state, dispatch } = useStore()

  useEffect(() => {
    function onMessage(e) {
      if (e.origin !== window.location.origin) return
      if (!frame.current || e.source !== frame.current.contentWindow) return
      const d = e.data
      if (!d || d.type !== 'matryxo:login') return
      const plan = publicLoginPlan(state.users, { role: d.role, email: d.email })
      if (!plan.ok) return
      if (plan.existing) {
        dispatch({ type: 'LOGIN', key: plan.existing.key })
        navigate(homeFor(plan.existing.role))
      } else {
        dispatch({ type: 'REGISTER_AND_LOGIN', role: plan.create.role, email: plan.create.email })
        navigate(homeFor(plan.create.role))
      }
    }
    window.addEventListener('message', onMessage)
    return () => window.removeEventListener('message', onMessage)
  }, [state.users, dispatch, navigate])

  return (
    <iframe
      ref={frame}
      src="/matryxo-original.html"
      title="MATRYXO Application"
      style={{ width: '100%', height: '100vh', border: 'none', display: 'block' }}
    />
  )
}
