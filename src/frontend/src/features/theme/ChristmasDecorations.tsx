/** Purely decorative: never participates in focus, gestures, or announcements. */
export function ChristmasDecorations() {
  return (
    <div className="christmas-frame" aria-hidden="true">
      <span className="christmas-frame__edge christmas-frame__edge--top" />
      <span className="christmas-frame__edge christmas-frame__edge--right" />
      <span className="christmas-frame__edge christmas-frame__edge--bottom" />
      <span className="christmas-frame__edge christmas-frame__edge--left" />
    </div>
  )
}
