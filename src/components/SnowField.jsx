import { useEffect, useRef } from 'react'
import { startSnow } from '../lib/snow'

/**
 * Background: Christmas-red glow with two soft clouds (candy pink + ribbon green) and a snowfall canvas.
 * Sits behind everything (-z-10). Pauses when the tab is hidden.
 */
export default function SnowField() {
  const ref = useRef(null)

  useEffect(() => startSnow(ref.current), [])

  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden" aria-hidden="true">
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(1200px 700px at 50% -10%, rgba(216,46,48,.75), transparent 65%), linear-gradient(180deg, #9F0216 0%, #8A0113 100%)',
        }}
      />
      <div
        className="nebula absolute -left-1/4 top-[10%] h-[70vh] w-[70vw] rounded-full"
        style={{ background: 'radial-gradient(closest-side, rgba(242,146,148,.20), transparent)' }}
      />
      <div
        className="nebula nebula-b absolute -right-1/4 top-[45%] h-[75vh] w-[75vw] rounded-full"
        style={{ background: 'radial-gradient(closest-side, rgba(13,163,94,.16), transparent)' }}
      />
      <canvas ref={ref} className="absolute inset-0" />
    </div>
  )
}
