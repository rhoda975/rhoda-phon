import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'

const CANE = 'M222 132 H84 A52 52 0 0 1 84 28 H116'
const BAR_X = 214
const BAR_W = 536
const FILL_W = BAR_W - 14

/** Candy cane + progress bar drawn in ONE svg so they always line up and scale together. */
function CaneBar({ progress }) {
  const w = Math.max(44, (FILL_W * progress) / 100)
  return (
    <svg viewBox="0 0 760 180" className="block h-auto w-full" aria-hidden="true">
      <defs>
        <pattern id="stripes" width="46" height="46" patternUnits="userSpaceOnUse" patternTransform="rotate(55)">
          <rect width="46" height="46" fill="#FFF6EA" />
          <rect width="15" height="46" fill="#D82E30" />
          <rect x="22" width="7" height="46" fill="#0DA35E" />
        </pattern>
        <pattern id="barstripes" width="40" height="40" patternUnits="userSpaceOnUse" patternTransform="rotate(-45)">
          <rect width="40" height="40" fill="#FFF6EA" />
          <rect width="10" height="40" fill="#9F0216" />
          <rect x="20" width="10" height="40" fill="#0DA35E" />
        </pattern>
        <mask id="caneMask">
          <path d={CANE} fill="none" stroke="#fff" strokeWidth="34" strokeLinecap="round" />
        </mask>
      </defs>

      {/* progress bar */}
      <rect x={BAR_X} y="102" width={BAR_W} height="60" rx="30" fill="none" stroke="#FFF6EA" strokeWidth="4" />
      <rect x={BAR_X + 9} y="111" width={w} height="42" rx="21" fill="url(#barstripes)" />

      {/* candy cane: shadow + striped body (diagonal stripes via mask) */}
      <path d={CANE} fill="none" stroke="rgba(63,0,10,.3)" strokeWidth="36" strokeLinecap="round" transform="translate(3 7)" />
      <rect x="0" y="0" width="240" height="180" fill="url(#stripes)" mask="url(#caneMask)" />
    </svg>
  )
}

/**
 * "Holidays loading…" screen: a candy cane pushing a striped progress bar.
 * Finishes once fonts are ready (and after a short minimum so the screen is seen).
 */
export default function LoadingScreen({ onDone, minMs = 1500 }) {
  const [shown, setShown] = useState(0)
  const [visible, setVisible] = useState(true)
  const start = useRef(performance.now())
  const ready = useRef(false)

  useEffect(() => {
    const done = () => {
      ready.current = true
    }
    if (document.fonts?.ready) document.fonts.ready.then(done, done)
    else done()
    const fallback = setTimeout(done, 3500)
    return () => clearTimeout(fallback)
  }, [])

  useEffect(() => {
    let raf
    const tick = () => {
      const t = Math.min(1, (performance.now() - start.current) / minMs)
      // ease-out so it feels quick, hold at 96% until fonts are in, then finish
      const eased = 1 - Math.pow(1 - t, 2)
      const cap = ready.current ? 100 : 96
      setShown((s) => Math.max(s, Math.min(cap, Math.round(eased * 100))))
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [minMs])

  useEffect(() => {
    if (shown >= 100) {
      const t = setTimeout(() => setVisible(false), 350)
      return () => clearTimeout(t)
    }
  }, [shown])

  return (
    <AnimatePresence onExitComplete={onDone}>
      {visible && (
        <motion.div
          key="loader"
          className="fixed inset-0 z-[200] flex items-center justify-center px-5"
          style={{ background: '#D82E30' }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6 }}
          role="status"
          aria-label="Loading"
        >
          <div className="w-full max-w-[760px]">
            <p
              className="font-medium uppercase text-[#FFF6EA]"
              style={{ marginLeft: '28.5%', fontSize: 'clamp(14px, 3.4vw, 28px)', letterSpacing: '0.28em', marginBottom: '0.5em' }}
            >
              Holidays loading…
            </p>
            <CaneBar progress={shown} />
            <p className="-mt-1 text-right font-mono text-xs tabular-nums text-[#FFF6EA]/80">{shown}%</p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
