// Kickombo's own volley player (the Kick buttons). Drawn for us; plays its swing when
// a parent with `kick-trigger` is hovered, focused or marked `data-kicking` (see globals.css)
export function KickIcon({ size = 24 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.6}
      strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="kick-icon overflow-visible">
      <path className="kick-arc" strokeWidth={1.2} d="M2.6 17.6C5.4 11.4 11 8.6 16.8 9.1" />
      <path className="kick-arc" strokeWidth={1.2} d="M4.6 19.4C7.4 14.6 11.6 12.4 15.4 12.2" />
      <circle cx="8.5" cy="4" r="2.1" fill="currentColor" stroke="none" />
      <path d="M9 7L7.6 12.5" />
      <path d="M8.8 8L5.2 9.2 3 7.8M8.8 8l2.8 1.6" />
      <path d="M7.6 12.5l-1 4.1-2.4 4" />
      <path className="kick-leg" d="M7.6 12.5l4.6.3 4.4-2.2" />
      <circle className="kick-ball" cx="19.6" cy="9" r="1.9" fill="currentColor" stroke="none" />
    </svg>
  )
}
