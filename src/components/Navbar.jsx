import { motion } from 'framer-motion'
import { navLinks } from '../config/site'

export default function Navbar({ active, onNavigate, ready = true }) {
  return (
    <nav className="fixed left-1/2 top-4 z-50 -translate-x-1/2" aria-label="Main">
      <motion.ul
        initial={{ y: -70, opacity: 0 }}
        animate={ready ? { y: 0, opacity: 1 } : { y: -70, opacity: 0 }}
        transition={{ type: 'spring', stiffness: 120, damping: 16, delay: 0.1 }}
        className="flex items-center gap-1 rounded-full border border-white/10 bg-[#270D20]/85 p-1.5 shadow-[0_8px_32px_rgba(0,0,0,0.5)] backdrop-blur-md">
        {navLinks.map((l) => {
          const isActive = active === l.id
          return (
            <li key={l.id} className="relative">
              <button
                onClick={() => onNavigate(l.id)}
                className={`relative z-10 rounded-full px-3.5 py-2 text-xs font-semibold transition-colors sm:px-5 sm:text-sm ${
                  isActive ? 'text-white' : 'text-gray-400 hover:text-white'
                }`}
              >
                {l.label}
              </button>
              {isActive && (
                <motion.span
                  layoutId="nav-pill"
                  className="absolute inset-0 rounded-full bg-accent shadow-glow"
                  transition={{ type: 'spring', stiffness: 400, damping: 34 }}
                />
              )}
            </li>
          )
        })}
      </motion.ul>
    </nav>
  )
}
