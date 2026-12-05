// Illustrated stand-in for products without a photo. Category picks the drawing.
const SHAPES = {
  Polymers: '<circle cx="30" cy="42" r="7"/><circle cx="46" cy="38" r="7"/><circle cx="62" cy="43" r="7"/><circle cx="38" cy="54" r="7"/><circle cx="54" cy="54" r="7"/>',
  Metals: '<path d="M18 52h60l-8-16H26z"/><path d="M26 36l6-10h32l6 10M18 52v8h60v-8"/>',
  Steel: '<ellipse cx="48" cy="36" rx="26" ry="9"/><path d="M22 36v18c0 5 12 9 26 9s26-4 26-9V36"/><ellipse cx="48" cy="36" rx="10" ry="3.5"/>',
  'Construction Materials': '<path d="M16 62 40 30l14 18 8-10 18 24z"/><path d="M34 38l6-8 6 8"/>',
  Minerals: '<path d="M22 56l10-20 12 8 10-16 18 28z"/><path d="M44 44l-4 12M54 28l4 28"/>',
  Textiles: '<rect x="22" y="30" width="52" height="30" rx="6"/><path d="M22 40h52M22 50h52"/>',
  Rubber: '<rect x="20" y="28" width="56" height="8" rx="2"/><rect x="24" y="40" width="48" height="8" rx="2"/><rect x="20" y="52" width="56" height="8" rx="2"/>',
}

export default function ProductPlaceholder({ category, label = 'Illustrated placeholder' }) {
  return (
    <svg className="ph-art" viewBox="0 0 96 80" role="img" aria-label={label} fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" strokeLinecap="round">
      <g dangerouslySetInnerHTML={{ __html: SHAPES[category] || SHAPES.Metals }} />
    </svg>
  )
}
