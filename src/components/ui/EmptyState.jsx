import Icon from './Icon.jsx'

export default function EmptyState({ icon = 'box', title, text, action }) {
  return (
    <div className="empty">
      <span className="empty-ic"><Icon name={icon} size={28} /></span>
      <h3>{title}</h3>
      {text && <p className="muted">{text}</p>}
      {action}
    </div>
  )
}
