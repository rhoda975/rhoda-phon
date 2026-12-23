import { motion } from 'framer-motion'

/** Scroll-triggered fade / slide-up. Opacity + transform only (cheap). Plays once. */
export default function Reveal({ children, delay = 0, y = 28, x = 0, className = '' }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y, x }}
      whileInView={{ opacity: 1, y: 0, x: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  )
}
