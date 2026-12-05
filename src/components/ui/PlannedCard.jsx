import Badge from './Badge.jsx'
import Card from './Card.jsx'

// Clearly labelled placeholder used ONLY in Phase 1 for pages that are built in later phases.
export default function PlannedCard({ phase, source, bullets = [] }) {
  return (
    <Card>
      <div className="row wrap" style={{ marginBottom: 8 }}>
        <Badge tone="warn">Planned for Phase {phase}</Badge>
        <Badge tone="neutral">Source: {source}</Badge>
      </div>
      <p className="muted">This page is part of the approved plan and is not built yet. It will contain:</p>
      <ul className="planned-list">{bullets.map((b) => <li key={b}>{b}</li>)}</ul>
    </Card>
  )
}
