export default function Card({ title, action, children, className = '', pad = true }) {
  return (
    <section className={`card${pad ? '' : ' card-flush'} ${className}`}>
      {(title || action) && (
        <header className="card-head">
          {title && <h2>{title}</h2>}
          {action}
        </header>
      )}
      {children}
    </section>
  )
}
