import { useMemo, useState } from 'react'
import { NavLink, Outlet, matchPath, useLocation, useNavigate } from 'react-router-dom'
import { Button, DemoBadge, Icon } from '../components/ui/index.js'
import { useStore } from '../store/useStore.js'

const toPath = (config, p) => (p ? `${config.homePath}/${p}` : config.homePath)

function NavList({ config, account, onNavigate }) {
  const visible = config.items.filter((i) => !i.hidden)
  return (
    <nav aria-label={`${config.roleLabel} navigation`}>
      {visible.map((item, idx) => {
        const locked = !config.canAccess(account, item)
        const heading = item.group && (idx === 0 || visible[idx - 1].group !== item.group) ? <div className="nav-group" key={`g-${item.group}`}>{item.group}</div> : null
        const body = (<><Icon name={item.icon} size={19} /><span>{item.label}</span>{locked && <Icon name="lock" size={15} className="nav-lock" />}</>)
        return (
          <div key={item.path || 'index'}>
            {heading}
            {locked ? (
              <span className="nav-link" aria-disabled="true" title="Locked until Customer Care approves your documents" style={{ opacity: 0.55, cursor: 'not-allowed' }}>{body}</span>
            ) : (
              <NavLink to={toPath(config, item.path)} end={item.path === ''} className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`} onClick={onNavigate}>{body}</NavLink>
            )}
          </div>
        )
      })}
      {(config.extraNav || []).map((x) => (
        <NavLink key={x.to} to={x.to} className="nav-link" onClick={onNavigate}><Icon name={x.icon} size={19} /><span>{x.label}</span></NavLink>
      ))}
    </nav>
  )
}

export default function PortalLayout({ config }) {
  const { state, dispatch, account } = useStore()
  const navigate = useNavigate()
  const { pathname } = useLocation()
  // Open state is tied to the page it was opened on, so it closes by itself after navigation.
  const [drawerAt, setDrawerAt] = useState(null)
  const [moreAt, setMoreAt] = useState(null)
  const drawer = drawerAt === pathname
  const more = moreAt === pathname
  const setDrawer = (v) => setDrawerAt(v ? pathname : null)
  const setMore = (v) => setMoreAt(v ? pathname : null)

  const current = useMemo(() => config.items.find((i) => matchPath({ path: toPath(config, i.path), end: true }, pathname)), [config, pathname])
  const bellItem = config.items.find((i) => i.path === 'notifications' || i.path === 'alerts')
  const unread = state.notifications.filter((n) => n.role === account.role && !n.read && (n.audience === 'any' || n.audience === account.verification)).length
  const banner = config.banner(account)
  const bottomItems = config.items.filter((i) => i.primary && config.canAccess(account, i)).sort((a, b) => a.primary - b.primary).slice(0, 4)

  const logout = () => { dispatch({ type: 'LOGOUT' }); navigate('/', { replace: true }) }

  return (
    <div className={`shell${config.mobile === 'bottom' ? ' has-bottom' : ''}`}>
      <aside className="sidebar">
        <div className="brand"><span className="brand-logo">MATRYXO</span><span className="brand-role">{config.roleLabel}</span></div>
        <NavList config={config} account={account} />
        <div className="sidebar-foot">
          <div className="muted" style={{ fontSize: 13, marginBottom: 8 }}>{account.name}</div>
          <DemoBadge>{account.demo ? 'DEMO ACCOUNT' : 'DEMO'}</DemoBadge>
          <Button variant="ghost" block style={{ marginTop: 12 }} onClick={logout}><Icon name="logout" size={18} />Log out</Button>
        </div>
      </aside>

      <div className="main">
        <header className="topbar">
          {config.mobile === 'drawer' && <button className="icon-btn menu-btn" onClick={() => setDrawer(true)} aria-label="Open menu"><Icon name="menu" /></button>}
          <div className="grow">{current ? current.label : config.roleLabel}</div>
          <DemoBadge>DEMO DATA</DemoBadge>
          {bellItem && (
            <button className="icon-btn" aria-label={`Notifications, ${unread} unread`} onClick={() => navigate(toPath(config, bellItem.path))}>
              <Icon name="bell" />
              {unread > 0 && <span className="bell-count">{unread}</span>}
            </button>
          )}
          <div className="user-chip">
            <div className="who"><div style={{ fontWeight: 600, fontSize: 14 }}>{account.name}</div><small>{config.roleLabel}{account.role === 'admin' && config.portal === 'care' ? ' (viewing as Admin)' : ''}</small></div>
          </div>
        </header>

        <main className="content">
          {banner && <div className="banner banner-warn" role="status" style={{ marginBottom: 16 }}><Icon name="alert" size={18} /><span>{banner}</span></div>}
          <Outlet />
        </main>
      </div>

      {config.mobile === 'bottom' && (
        <nav className="bottom-nav" aria-label="Primary">
          {bottomItems.map((i) => (
            <NavLink key={i.path || 'index'} to={toPath(config, i.path)} end={i.path === ''} className={({ isActive }) => `bn-item${isActive ? ' active' : ''}`}>
              <Icon name={i.icon} size={22} /><span>{i.label.replace('My ', '').replace('Add Product', 'Add')}</span>
            </NavLink>
          ))}
          <button className="bn-item" onClick={() => setMore(true)} aria-label="More"><Icon name="more" size={22} /><span>More</span></button>
        </nav>
      )}

      {more && (<><div className="sheet-backdrop" onClick={() => setMore(false)} /><div className="sheet" role="dialog" aria-label="All pages"><NavList config={config} account={account} onNavigate={() => setMore(false)} /><Button variant="ghost" block style={{ marginTop: 10 }} onClick={logout}><Icon name="logout" size={18} />Log out</Button></div></>)}

      {config.mobile === 'drawer' && drawer && <div className="sheet-backdrop" onClick={() => setDrawer(false)} />}
      {config.mobile === 'drawer' && (
        <aside className={`drawer${drawer ? ' open' : ''}`} aria-hidden={!drawer} aria-label="Menu">
          <div className="brand"><span className="brand-logo">MATRYXO</span><span className="brand-role">{config.roleLabel}</span></div>
          <NavList config={config} account={account} onNavigate={() => setDrawer(false)} />
          <Button variant="ghost" block style={{ marginTop: 14 }} onClick={logout}><Icon name="logout" size={18} />Log out</Button>
        </aside>
      )}
    </div>
  )
}
