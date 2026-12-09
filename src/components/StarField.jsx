import { useEffect, useRef } from 'react'
import { startStars } from '../lib/stars'

/**
 * Background: static navy glow + two slowly drifting nebula clouds (CSS transforms only)
 * + the layered starfield canvas. Pauses when the tab is hidden.
 */
export default function StarField() {
  const ref = useRef(null)

  useEffect(() => startStars(ref.current), [])

  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden" aria-hidden="true">
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(1100px 650px at 50% -8%, rgba(123,40,87,.55), transparent 65%), #270D20',
        }}
      />
      <div
        className="nebula absolute -left-1/4 top-[10%] h-[70vh] w-[70vw] rounded-full"
        style={{ background: 'radial-gradient(closest-side, rgba(217,91,150,.16), transparent)' }}
      />
      <div
        className="nebula nebula-b absolute -right-1/4 top-[45%] h-[75vh] w-[75vw] rounded-full"
        style={{ background: 'radial-gradient(closest-side, rgba(123,40,87,.30), transparent)' }}
      />
      <canvas ref={ref} className="absolute inset-0" />
    </div>
  )
}
