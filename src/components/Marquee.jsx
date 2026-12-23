const words = ['Holiday Bookings', 'Direct Bookings', 'AI Automation', 'Lead Generation', 'Revenue Share', 'East Africa', 'Happy Guests']

/** Slim ticker. Pure CSS animation (no JS per frame). */
export default function Marquee() {
  const items = [...words, ...words, ...words, ...words]
  return (
    <div className="relative overflow-hidden border-y border-white/5 py-5" aria-hidden="true">
      <div className="marquee-track flex w-max gap-10 whitespace-nowrap">
        {items.map((w, i) => (
          <span key={i} className="flex items-center gap-10 font-mono text-sm uppercase tracking-[0.25em] text-gray-500">
            {w}
            <span className="text-blue-500">/</span>
          </span>
        ))}
      </div>
    </div>
  )
}
