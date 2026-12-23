import { useEffect, useRef } from 'react'

/**
 * Two things, both GPU-cheap:
 *  1. a soft warm glow that trails the mouse across the whole page
 *  2. a spotlight highlight that follows the cursor inside any `.glass-hover` card
 * Fine-pointer devices only.
 */
export default function CursorGlow() {
  const ref = useRef(null)

  useEffect(() => {
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let raf = 0
    let x = -600
    let y = -600
    let tx = -600
    let ty = -600

    const loop = () => {
      x += (tx - x) * 0.1
      y += (ty - y) * 0.1
      if (ref.current && !document.hidden) ref.current.style.transform = `translate3d(${x - 320}px, ${y - 320}px, 0)`
      raf = requestAnimationFrame(loop)
    }
    const move = (e) => {
      tx = e.clientX
      ty = e.clientY
      const card = e.target.closest ? e.target.closest('.glass-hover') : null
      if (card) {
        const r = card.getBoundingClientRect()
        card.style.setProperty('--mx', `${e.clientX - r.left}px`)
        card.style.setProperty('--my', `${e.clientY - r.top}px`)
      }
    }
    raf = requestAnimationFrame(loop)
    window.addEventListener('mousemove', move, { passive: true })
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('mousemove', move)
    }
  }, [])

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 h-[640px] w-[640px] rounded-full"
      style={{
        zIndex: -5,
        background: 'radial-gradient(circle, rgba(255,246,234,.10), rgba(242,146,148,.05) 40%, transparent 65%)',
        willChange: 'transform',
        transform: 'translate3d(-700px,-700px,0)',
      }}
    />
  )
}
