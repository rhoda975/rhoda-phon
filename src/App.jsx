import { useEffect, useMemo, useState } from 'react'
import { Route, Routes, useLocation, useNavigate } from 'react-router-dom'
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion'
import StarField from './components/StarField'
import Navbar from './components/Navbar'
import LoadingScreen from './components/LoadingScreen'
import CustomCursor from './components/CustomCursor'
import CursorGlow from './components/CursorGlow'
import ErrorBoundary from './components/ErrorBoundary'
import Home from './pages/Home'
import ProjectDetail from './pages/ProjectDetail'
import useActiveSection from './hooks/useActiveSection'
import { scrollToId, scrollTopInstant } from './lib/scroll'
import { navLinks } from './config/site'

const page = {
  initial: { opacity: 0, y: 14 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0 },
  transition: { duration: 0.3, ease: [0.22, 1, 0.36, 1] },
}

export default function App() {
  const [loaded, setLoaded] = useState(false)
  const ids = useMemo(() => navLinks.map((l) => l.id), [])
  const active = useActiveSection(ids)
  const navigate = useNavigate()
  const location = useLocation()
  const { scrollYProgress } = useScroll()
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 30, mass: 0.3 })

  useEffect(() => {
    scrollTopInstant()
  }, [location.pathname])

  const goTo = (id) => {
    if (location.pathname !== '/') {
      navigate('/')
      setTimeout(() => scrollToId(id), 500)
    } else scrollToId(id)
  }

  const isHome = location.pathname === '/'

  return (
    <ErrorBoundary
      fallback={
        <div className="flex min-h-screen flex-col items-center justify-center gap-3 px-6 text-center">
          <p className="text-2xl font-extrabold text-white">Something went wrong</p>
          <button onClick={() => window.location.reload()} className="btn-primary">Reload</button>
        </div>
      }
    >
      <StarField />
      <CursorGlow />
      <CustomCursor />
      <LoadingScreen onDone={() => setLoaded(true)} />
      <motion.div
        style={{ scaleX: progress }}
        className="fixed inset-x-0 top-0 z-[60] h-[3px] origin-left bg-gradient-to-r from-blue-500 via-indigo-400 to-violet-500"
      />
      <Navbar active={isHome ? active : null} onNavigate={goTo} ready={loaded} />
      <AnimatePresence mode="wait">
        <motion.div key={isHome ? 'home' : location.pathname} {...page}>
          <Routes location={location}>
            <Route path="/" element={<Home active={loaded ? active : null} goTo={goTo} ready={loaded} />} />
            <Route path="/project/:slug" element={<ProjectDetail />} />
            <Route path="*" element={<ProjectDetail />} />
          </Routes>
        </motion.div>
      </AnimatePresence>
    </ErrorBoundary>
  )
}
