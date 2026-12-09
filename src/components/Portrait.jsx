import { useRef, useState } from 'react'
import { site } from '../config/site'

/**
 * Centered cut-out portrait. Cheap by design: CSS transitions + CSS variables only.
 *  - idle: transparent cut-out with a red/blue glow
 *  - hover/tap: detail-enhanced photo on a dark purple stage with a mouse-following spotlight, grid and rim light
 */
export default function Portrait() {
  const frame = useRef(null)
  const raf = useRef(0)
  const [on, setOn] = useState(false)

  const move = (e) => {
    const { clientX, clientY } = e
    cancelAnimationFrame(raf.current)
    raf.current = requestAnimationFrame(() => {
      const el = frame.current
      if (!el) return
      const r = el.getBoundingClientRect()
      const px = (clientX - r.left) / r.width
      const py = (clientY - r.top) / r.height
      el.style.setProperty('--px', `${(px * 100).toFixed(1)}%`)
      el.style.setProperty('--py', `${(py * 100).toFixed(1)}%`)
      el.style.transform = `rotateY(${((px - 0.5) * 12).toFixed(2)}deg) rotateX(${(-(py - 0.5) * 9).toFixed(2)}deg)`
    })
  }
  const leave = () => {
    cancelAnimationFrame(raf.current)
    setOn(false)
    if (frame.current) frame.current.style.transform = 'rotateY(0deg) rotateX(0deg)'
  }

  return (
    <div className="relative mx-auto w-full max-w-[420px]" style={{ perspective: 1100 }}>
      <span className="glass float absolute -left-3 top-[18%] z-30 hidden px-3 py-1.5 font-mono text-[11px] text-blue-200 sm:block lg:-left-10">
        AI Automation
      </span>
      <span style={{ animationDelay: '1.2s' }} className="glass float absolute -right-3 top-[48%] z-30 hidden px-3 py-1.5 font-mono text-[11px] text-violet-200 sm:block lg:-right-10">
        Hospitality Growth
      </span>

      <div
        ref={frame}
        data-cursor
        onMouseMove={move}
        onMouseEnter={() => setOn(true)}
        onMouseLeave={leave}
        onClick={() => setOn((v) => !v)}
        style={{ '--px': '50%', '--py': '30%', transition: 'transform 0.25s ease-out', transformStyle: 'preserve-3d' }}
        className="relative aspect-[3/4.4] w-full will-change-transform"
      >
        {/* idle glow: red + blue */}
        <div
          className="absolute inset-x-[-6%] inset-y-[10%] rounded-full transition-opacity duration-500"
          style={{
            opacity: on ? 0 : 1,
            background:
              'radial-gradient(closest-side at 28% 40%, rgba(255,214,232,.30), transparent 100%), radial-gradient(closest-side at 72% 60%, rgba(217,91,150,.45), transparent 100%)',
          }}
        />

        {/* hover stage */}
        <div
          className="absolute inset-0 overflow-hidden rounded-[2rem] border border-violet-400/30 bg-gradient-to-b from-[#7B2857] via-[#3a1230] to-[#270D20] transition-[opacity,transform] duration-500"
          style={{
            opacity: on ? 1 : 0,
            transform: on ? 'scale(1)' : 'scale(0.94)',
            boxShadow: '0 0 70px -12px rgba(217,91,150,.6)',
          }}
        >
          <div
            className="absolute inset-0 opacity-40"
            style={{
              backgroundImage:
                'linear-gradient(rgba(243,173,201,.14) 1px, transparent 1px), linear-gradient(90deg, rgba(243,173,201,.14) 1px, transparent 1px)',
              backgroundSize: '34px 34px',
              maskImage: 'radial-gradient(ellipse at 50% 30%, #000 20%, transparent 75%)',
              WebkitMaskImage: 'radial-gradient(ellipse at 50% 30%, #000 20%, transparent 75%)',
            }}
          />
          <div
            className="absolute inset-0"
            style={{ background: 'radial-gradient(360px circle at var(--px) var(--py), rgba(243,173,201,.5), transparent 62%)' }}
          />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_100%,rgba(0,0,0,.8),transparent_60%)]" />
        </div>

        {/* cut-out: idle photo crossfades to the detail-enhanced one */}
        <div className="absolute inset-0 z-10">
          <img
            src={site.photos.about}
            alt={site.name}
            draggable={false}
            decoding="async"
            className="absolute inset-0 h-full w-full select-none object-contain object-bottom transition-opacity duration-500"
            style={{ opacity: on ? 0 : 1 }}
          />
          <img
            src={site.photos.aboutHover}
            alt=""
            draggable={false}
            decoding="async"
            className="absolute inset-0 h-full w-full select-none object-contain object-bottom transition-opacity duration-500"
            style={{ opacity: on ? 1 : 0 }}
          />
        </div>

        {/* name card */}
        <div
          className="absolute inset-x-0 bottom-4 z-20 text-center transition-[opacity,transform] duration-500"
          style={{ opacity: on ? 1 : 0, transform: on ? 'translateY(0)' : 'translateY(16px)' }}
        >
          <p className="text-lg font-extrabold tracking-wide text-white">{site.name}</p>
          <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-violet-300">Growth Operator</p>
        </div>
      </div>
    </div>
  )
}
