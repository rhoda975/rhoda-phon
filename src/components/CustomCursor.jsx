import { useEffect, useState } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'

/** Dot + trailing ring driven by springs (no React re-render per frame). Fine-pointer devices only. */
export default function CustomCursor() {
  const [enabled, setEnabled] = useState(false)
  const [active, setActive] = useState(false)
  const x = useMotionValue(-100)
  const y = useMotionValue(-100)
  const dotX = useSpring(x, { stiffness: 900, damping: 50, mass: 0.2 })
  const dotY = useSpring(y, { stiffness: 900, damping: 50, mass: 0.2 })
  const ringX = useSpring(x, { stiffness: 160, damping: 20, mass: 0.6 })
  const ringY = useSpring(y, { stiffness: 160, damping: 20, mass: 0.6 })

  useEffect(() => {
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return
    setEnabled(true)
    document.body.classList.add('custom-cursor')
    const move = (e) => {
      x.set(e.clientX)
      y.set(e.clientY)
    }
    const over = (e) => setActive(!!e.target.closest('a, button, [role="button"], input, textarea, label, [data-cursor]'))
    window.addEventListener('mousemove', move)
    window.addEventListener('mouseover', over)
    return () => {
      document.body.classList.remove('custom-cursor')
      window.removeEventListener('mousemove', move)
      window.removeEventListener('mouseover', over)
    }
  }, [x, y])

  if (!enabled) return null
  const size = active ? 56 : 34

  return (
    <>
      <motion.div
        className="pointer-events-none fixed left-0 top-0 z-[100] h-2 w-2 rounded-full bg-gray-300"
        style={{ x: dotX, y: dotY, marginLeft: -4, marginTop: -4 }}
      />
      <motion.div
        className="pointer-events-none fixed left-0 top-0 z-[99] rounded-full border border-gray-300/70"
        style={{ x: ringX, y: ringY }}
        animate={{
          width: size,
          height: size,
          marginLeft: -size / 2,
          marginTop: -size / 2,
          backgroundColor: active ? 'rgba(237,219,195,0.18)' : 'rgba(237,219,195,0)',
        }}
        transition={{ type: 'spring', stiffness: 300, damping: 24 }}
      />
    </>
  )
}
