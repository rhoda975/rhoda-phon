import { Suspense, lazy, useRef } from 'react'
import { motion, useInView, useScroll, useTransform } from 'framer-motion'
import useTypewriter from '../hooks/useTypewriter'
import useMediaQuery from '../hooks/useMediaQuery'
import Badge2D from '../components/Badge2D'
import ErrorBoundary from '../components/ErrorBoundary'
import Magnetic from '../components/Magnetic'
import SplitText from '../components/SplitText'
import { Arrow, Send, socialIcon } from '../components/Icons'
import { canRun3D } from '../lib/scroll'
import { site } from '../config/site'

const Lanyard = lazy(() => import('../components/Lanyard'))

const ease = [0.22, 1, 0.36, 1]

export default function Hero({ goTo, ready = true }) {
  const typed = useTypewriter(site.roles)
  const small = useMediaQuery('(max-width: 1023px)')
  const boxRef = useRef(null)
  const inView = useInView(boxRef)
  const { scrollY } = useScroll()
  // badge drifts up and fades as you scroll
  const y = useTransform(scrollY, [0, 600], [0, -420])
  const opacity = useTransform(scrollY, [0, 450], [1, 0])
  const use3D = !small && canRun3D()
  // desktops that fall back to the flat badge still get a strap that reaches the top of the page
  const reach = !small && !use3D

  // everything waits for the loading screen to finish, so you actually see the entrance
  const up = (d) => ({
    initial: { opacity: 0, y: 22 },
    animate: ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 22 },
    transition: { duration: 0.7, delay: d, ease },
  })

  return (
    <section id="home" className="relative mx-auto grid min-h-screen max-w-7xl items-center gap-6 px-6 pb-10 pt-28 lg:grid-cols-2">
      <div>
        <motion.p
          {...up(0.05)}
          className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-3 py-1 font-mono text-[11px] text-emerald-300"
        >
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
          </span>
          {site.status}
        </motion.p>

        <h1 className="mt-6 text-5xl font-extrabold leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl">
          <span className="block overflow-hidden pb-[0.12em]">
            <motion.span
              className="text-gradient-blue text-shimmer block"
              initial={{ y: '115%' }}
              animate={ready ? { y: '0%' } : { y: '115%' }}
              transition={{ duration: 0.9, delay: 0.15, ease }}
            >
              Ho ho hello!
            </motion.span>
          </span>
          <span className="block text-white">
            <SplitText text="Let’s fill every room." ready={ready} delay={0.35} />
          </span>
        </h1>

        <motion.p {...up(0.8)} className="mt-5 h-8 font-mono text-base font-medium text-blue-300 sm:text-lg">
          <span className="text-gray-600">&gt; </span>
          {typed}
          <span className="ml-0.5 inline-block w-[2px] animate-pulse bg-blue-400">&nbsp;</span>
        </motion.p>

        <motion.p {...up(0.9)} className="mt-4 max-w-lg text-sm leading-relaxed text-gray-400">{site.bio}</motion.p>

        <motion.div {...up(1.0)} className="mt-8 flex flex-wrap gap-3">
          <Magnetic>
            <button onClick={() => goTo('portfolio')} className="btn-primary">
              Peek at my work <Arrow className="h-4 w-4" />
            </button>
          </Magnetic>
          <Magnetic>
            <button onClick={() => goTo('contact')} className="btn-outline">
              Say hello <Send className="h-4 w-4" />
            </button>
          </Magnetic>
        </motion.div>

        <motion.div {...up(1.1)} className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-5">
          <div>
            <p className="mb-3 font-mono text-[11px] font-medium tracking-[0.25em] text-gray-500">SAY HI ON</p>
            <div className="flex gap-3">
              {site.socials.map((s) => {
                const Icon = socialIcon[s.id]
                return (
                  <Magnetic key={s.id} strength={0.4}>
                    <a
                      href={s.url}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={s.label}
                      className="glass glass-hover flex h-11 w-11 items-center justify-center text-gray-300 hover:text-white"
                    >
                      <Icon className="h-5 w-5" />
                    </a>
                  </Magnetic>
                )
              })}
            </div>
          </div>
          <div>
            <p className="mb-3 font-mono text-[11px] font-medium tracking-[0.25em] text-gray-500">STACK</p>
            <div className="flex flex-wrap gap-2">
              {['Python', 'Gemini API', 'Google Docs API'].map((t, i) => (
                <motion.span
                  key={t}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={ready ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
                  transition={{ delay: 1.2 + i * 0.1, type: 'spring', stiffness: 260, damping: 18 }}
                  className="rounded-md border border-white/10 bg-white/[0.03] px-2.5 py-1 font-mono text-[11px] text-gray-300"
                >
                  {t}
                </motion.span>
              ))}
            </div>
          </div>
        </motion.div>
      </div>

      {/* the badge fades in and the physics start once the page is revealed, so it swings down into place */}
      <motion.div ref={boxRef} style={{ y, opacity }} className={
          use3D || reach
            ? 'pointer-events-none absolute inset-y-0 right-0 w-1/2'
            : 'relative h-[520px] w-full sm:h-[600px] lg:h-[680px]'
        }
      >
        <motion.div
          className="pointer-events-auto h-full w-full"
          initial={{ opacity: 0 }}
          animate={{ opacity: ready ? 1 : 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          {use3D ? (
            <ErrorBoundary fallback={<div className="flex h-full justify-center"><Badge2D /></div>}>
              <Suspense fallback={null}>
                <Lanyard active={inView && ready} />
              </Suspense>
            </ErrorBoundary>
          ) : (
            <div className="flex h-full items-start justify-center">
              <Badge2D reach={reach} />
            </div>
          )}
        </motion.div>
      </motion.div>
    </section>
  )
}
