import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'

/** Black loading screen with big % counter, thin blue bar and "Loading assets…". Finishes once fonts are ready. */
export default function LoadingScreen({ onDone, minMs = 1400 }) {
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
      // hold at 96% until the fonts are in, then finish
      const cap = ready.current ? 100 : 96
      setShown((s) => Math.max(s, Math.min(cap, Math.round(t * 100))))
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [minMs])

  useEffect(() => {
    if (shown >= 100) {
      const t = setTimeout(() => setVisible(false), 300)
      return () => clearTimeout(t)
    }
  }, [shown])

  return (
    <AnimatePresence onExitComplete={onDone}>
      {visible && (
        <motion.div
          key="loader"
          className="fixed inset-0 z-[200] flex flex-col items-center justify-center bg-black"
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="flex items-start font-extrabold leading-none text-white">
            <span className="text-7xl tabular-nums sm:text-8xl">{shown}</span>
            <span className="mt-2 text-2xl text-blue-500 sm:text-3xl">%</span>
          </div>
          <div className="mt-8 h-[3px] w-56 overflow-hidden rounded-full bg-white/10 sm:w-72">
            <div className="h-full rounded-full bg-blue-500" style={{ width: `${shown}%` }} />
          </div>
          <p className="mt-4 font-mono text-xs tracking-wide text-gray-500">Loading assets…</p>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
