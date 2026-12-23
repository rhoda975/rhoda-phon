/** Static soft colour glows behind a section (no blur filters, no animation = no cost). Place as first child of a `relative` section. */
export default function SectionGlow({ flip = false }) {
  const a = flip ? '100%' : '0%'
  const b = flip ? '0%' : '100%'
  return (
    <div
      className="pointer-events-none absolute inset-0"
      style={{
        zIndex: -1,
        background: `radial-gradient(520px circle at ${a} 18%, rgba(242,146,148,.12), transparent 65%), radial-gradient(560px circle at ${b} 78%, rgba(13,163,94,.10), transparent 65%)`,
      }}
      aria-hidden="true"
    />
  )
}
