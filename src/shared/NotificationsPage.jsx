import { Button, Card, EmptyState, PageHeader } from '../components/ui/index.js'
import { useStore } from '../store/useStore.js'

export default function NotificationsPage() {
  const { state, dispatch, account } = useStore()
  const list = state.notifications.filter((n) => n.role === account.role && (n.audience === 'any' || n.audience === account.verification))
  const hasUnread = list.some((n) => !n.read)
  return (
    <>
      <PageHeader title="Notifications" subtitle="Only important updates. Sample demo notifications." actions={hasUnread && <Button variant="secondary" size="sm" onClick={() => dispatch({ type: 'MARK_ALL_READ', role: account.role })}>Mark all as read</Button>} />
      <Card pad={false} className="card-flush">
        {list.length === 0 && <EmptyState icon="bell" title="No notifications" text="Important updates will appear here." />}
        {list.map((n) => (
          <button key={n.id} className={`notif ${n.read ? 'read' : 'unread'}`} onClick={() => dispatch({ type: 'MARK_READ', id: n.id })}>
            <span className="notif-dot" aria-hidden="true" />
            <span>
              <strong>{n.title}</strong>
              <span className="muted" style={{ display: 'block', fontSize: 14 }}>{n.text}</span>
              <span className="muted" style={{ fontSize: 12 }}>{n.time}</span>
            </span>
          </button>
        ))}
      </Card>
    </>
  )
}
