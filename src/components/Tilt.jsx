import { useRef } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'

/** Wrapper that tilts toward the mouse in 3D. Pass the card classes via className. */
export default function Tilt({ children, max = 5, className = '' }) {
  const ref = useRef(null)
  const rx = useMotionValue(0)
  const ry = useMotionValue(0)
  const srx = useSpring(rx, { stiffness: 220, damping: 20 })
  const sry = useSpring(ry, { stiffness: 220, damping: 20 })

  const move = (e) => {
    const r = ref.current.getBoundingClientRect()
    ry.set(((e.clientX - r.left) / r.width - 0.5) * max * 2)
    rx.set(-((e.clientY - r.top) / r.height - 0.5) * max * 2)
  }
  const leave = () => {
    rx.set(0)
    ry.set(0)
  }

  // outer box never moves, so hover detection stays stable; only the inner box tilts
  return (
    <div ref={ref} onMouseMove={move} onMouseLeave={leave} className="flex h-full w-full" style={{ perspective: 900 }}>
      <motion.div style={{ rotateX: srx, rotateY: sry }} className={className}>
        {children}
      </motion.div>
    </div>
  )
}
