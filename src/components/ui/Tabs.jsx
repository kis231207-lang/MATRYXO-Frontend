export default function Tabs({ tabs, value, onChange }) {
  return (
    <div className="tabs" role="tablist">
      {tabs.map((t) => (
        <button key={t.value} role="tab" aria-selected={value === t.value} className={`tab${value === t.value ? ' on' : ''}`} onClick={() => onChange(t.value)}>{t.label}</button>
      ))}
    </div>
  )
}
