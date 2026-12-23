import { useEffect, useRef, useState } from 'react'
import { animate, useInView } from 'framer-motion'
import SectionHeading from '../components/SectionHeading'
import SectionGlow from '../components/SectionGlow'
import Reveal from '../components/Reveal'
import Portrait from '../components/Portrait'
import Magnetic from '../components/Magnetic'
import SpotifyEmbed from '../components/SpotifyEmbed'
import { Award, Clock, Code, Layers, Trophy, Zap } from '../components/Icons'
import { about, approach, education, music, stats } from '../config/content'
import { site } from '../config/site'

const icons = { code: Code, award: Award, trophy: Trophy, clock: Clock, zap: Zap, layers: Layers }

function Rich({ text }) {
  return text.split(/(\*\*[^*]+\*\*)/g).map((part, i) =>
    part.startsWith('**') ? (
      <strong key={i} className="font-semibold text-white">{part.slice(2, -2)}</strong>
    ) : (
      <span key={i}>{part}</span>
    )
  )
}

function CountUp({ to }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true })
  const [n, setN] = useState(0)
  useEffect(() => {
    if (!inView) return
    const c = animate(0, to, { duration: 1.6, ease: 'easeOut', onUpdate: (v) => setN(Math.round(v)) })
    return () => c.stop()
  }, [inView, to])
  return <span ref={ref}>{n}</span>
}

export default function About({ active, goTo }) {
  return (
    <section id="about" className="relative mx-auto max-w-7xl px-6 py-28">
      <SectionGlow />
      <SectionHeading index="01" label="About" title="Nice to meet you" id="about" active={active} />

      {/* heading, then paragraph | centered portrait | paragraph */}
      <Reveal className="mt-12 text-center">
        <h3 className="text-4xl font-extrabold leading-tight text-white sm:text-5xl lg:text-6xl">
          {about.greeting} <span className="text-gradient-blue">{site.name}</span>
        </h3>
        <p className="mt-3 font-mono text-xs tracking-wide text-blue-300">{site.role}</p>
      </Reveal>

      <div className="mt-14 grid items-center gap-10 lg:grid-cols-[1fr_minmax(300px,420px)_1fr] lg:gap-14">
        <Reveal x={-40} className="order-2 text-center lg:order-1 lg:text-right">
          <p className="text-base leading-relaxed text-gray-400"><Rich text={about.paragraphs[0]} /></p>
        </Reveal>
        <Reveal y={40} className="order-1 lg:order-2">
          <Portrait />
        </Reveal>
        <Reveal x={40} className="order-3 text-center lg:text-left">
          <p className="text-base leading-relaxed text-gray-400"><Rich text={about.paragraphs[1]} /></p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4 lg:justify-start">
            <Magnetic><button onClick={() => goTo('contact')} className="btn-primary">Say hello</button></Magnetic>
            <button onClick={() => goTo('portfolio')} className="text-sm font-semibold text-gray-400 transition hover:text-white">
              Peek at my work →
            </button>
          </div>
        </Reveal>
      </div>

      {/* how I work */}
      <div className="mt-24">
        <Reveal><p className="eyebrow mb-6 text-center">How I work</p></Reveal>
        <div className="grid gap-5 md:grid-cols-3">
          {approach.map((a, i) => {
            const Icon = icons[a.icon]
            return (
              <Reveal key={a.title} delay={i * 0.08}>
                <div className="glass glass-hover h-full p-6">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-500/15 text-blue-300">
                    <Icon className="h-5 w-5" />
                  </span>
                  <p className="mt-4 text-lg font-bold text-white">{a.title}</p>
                  <p className="mt-2 text-sm leading-relaxed text-gray-400">{a.text}</p>
                </div>
              </Reveal>
            )
          })}
        </div>
      </div>

      {/* education (hidden while the list is empty) */}
      {education.length > 0 && (
        <div className="mt-20">
          <Reveal><h3 className="mb-6 text-2xl font-extrabold text-white">Education</h3></Reveal>
          <div className="grid gap-5 sm:grid-cols-2">
            {education.map((e, i) => (
              <Reveal key={e.school} delay={i * 0.08}>
                <div className="glass glass-hover flex items-center gap-4 p-5">
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-blue-500/15 text-lg font-extrabold text-blue-300">{e.logo}</div>
                  <div>
                    <p className="font-bold text-white">{e.school}</p>
                    <p className="text-sm text-gray-400">{e.program}</p>
                    <p className="font-mono text-xs text-blue-400">{e.years}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      )}

      {/* stats */}
      <div className="mt-16 grid gap-5 sm:grid-cols-3">
        {stats.map((s, i) => {
          const Icon = icons[s.icon]
          return (
            <Reveal key={s.id} delay={i * 0.08}>
              <div className="glass glass-hover p-6 text-center">
                <Icon className="mx-auto h-6 w-6 text-blue-400" />
                <p className="mt-3 text-5xl font-extrabold text-white">
                  {s.prefix}
                  <CountUp to={s.value} />
                </p>
                <p className="mt-1 text-sm text-gray-400">{s.label}</p>
              </div>
            </Reveal>
          )
        })}
      </div>

      {/* music */}
      <div className="mt-24 grid items-center gap-10 md:grid-cols-2">
        <Reveal>
          <h3 className="text-4xl font-extrabold leading-tight text-white sm:text-5xl">{music.heading}</h3>
          <p className="mt-4 max-w-md text-sm leading-relaxed text-gray-400">{music.text}</p>
          <a href={music.url} target="_blank" rel="noreferrer" className="btn-outline mt-6">{music.linkLabel}</a>
        </Reveal>
        <Reveal delay={0.08} className="flex md:justify-end">
          <SpotifyEmbed />
        </Reveal>
      </div>
    </section>
  )
}
