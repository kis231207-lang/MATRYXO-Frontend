// steps: [{ label, detail?, state: 'done' | 'current' | 'todo' }]
export default function Timeline({ steps }) {
  return (
    <ol className="timeline">
      {steps.map((s, i) => (
        <li key={i} className={`tl-step ${s.state}`}>
          <span className="tl-dot" aria-hidden="true" />
          <div><strong>{s.label}</strong>{s.detail && <p className="muted">{s.detail}</p>}</div>
        </li>
      ))}
    </ol>
  )
}
