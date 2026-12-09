import { useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import SectionHeading from '../components/SectionHeading'
import SectionGlow from '../components/SectionGlow'
import Tilt from '../components/Tilt'
import ProjectVisual from '../components/ProjectVisual'
import { Arrow, Award, Code, Folder, Handshake, Trophy } from '../components/Icons'
import { achievements, certificates, partners, projects, techIcon, techStack } from '../config/content'

const container = { hidden: {}, show: { transition: { staggerChildren: 0.06 } } }
const item = { hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0, transition: { duration: 0.4 } } }

function ImageGrid({ items }) {
  return (
    <motion.div variants={container} initial="hidden" animate="show" className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((c) => (
        <motion.div key={c.title} variants={item} className="glass glass-hover overflow-hidden">
          <img src={c.image} alt={c.title} className="aspect-[10/7] w-full object-cover" loading="lazy" decoding="async" />
          <p className="px-4 py-3 text-sm font-semibold text-gray-200">{c.title}</p>
        </motion.div>
      ))}
    </motion.div>
  )
}

export default function Portfolio({ active }) {
  // tabs with no content are hidden
  const tabs = useMemo(
    () =>
      [
        { id: 'projects', label: 'Projects', Icon: Folder, show: projects.length > 0 },
        { id: 'certificates', label: 'Certificates', Icon: Award, show: certificates.length > 0 },
        { id: 'achievements', label: 'Achievements', Icon: Trophy, show: achievements.length > 0 },
        { id: 'tech', label: 'Tech Stack', Icon: Code, show: true },
        { id: 'partners', label: 'Partners', Icon: Handshake, show: true },
      ].filter((t) => t.show),
    []
  )
  const [tab, setTab] = useState(tabs[0].id)

  return (
    <section id="portfolio" className="relative mx-auto max-w-6xl px-6 py-28">
      <SectionGlow flip />
      <SectionHeading index="02" label="Work" title="Portfolio" id="portfolio" active={active} />

      <div className="mt-10 flex justify-center">
        <div className="flex max-w-full gap-1 overflow-x-auto rounded-full border border-white/10 bg-white/[0.03] p-1.5">
          {tabs.map(({ id, label, Icon }) => (
            <button
              key={id}
              onClick={() => setTab(id)}
              className={`flex shrink-0 items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold transition sm:px-5 sm:text-sm ${
                tab === id ? 'bg-accent text-white shadow-glow' : 'text-gray-400 hover:text-white'
              }`}
            >
              <Icon className="h-4 w-4" />
              {label}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-12 min-h-[320px]">
        <AnimatePresence mode="wait">
          <motion.div key={tab} exit={{ opacity: 0, transition: { duration: 0.12 } }}>
            {tab === 'projects' && (
              <motion.div variants={container} initial="hidden" animate="show" className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {projects.map((p) => (
                  <motion.div key={p.slug} variants={item} className="flex">
                    <Tilt className="glass glass-hover no-lift flex w-full flex-col overflow-hidden">
                      <ProjectVisual project={p} compact />
                      <div className="flex flex-1 flex-col p-6">
                        <h3 className="text-lg font-extrabold text-white">{p.title}</h3>
                        <p className="mt-3 line-clamp-6 flex-1 text-sm leading-relaxed text-gray-400">{p.description}</p>
                        <div className="mt-4 flex flex-wrap gap-2">
                          {p.tech?.map((t) => (
                            <span key={t} className="rounded-full border border-white/10 px-2.5 py-1 font-mono text-[10px] text-gray-300">{t}</span>
                          ))}
                        </div>
                        <Link to={`/project/${p.slug}`} className="btn-primary mt-5 w-fit">
                          Details <Arrow className="h-4 w-4" />
                        </Link>
                      </div>
                    </Tilt>
                  </motion.div>
                ))}
              </motion.div>
            )}
            {tab === 'certificates' && <ImageGrid items={certificates} />}
            {tab === 'achievements' && <ImageGrid items={achievements} />}
            {tab === 'tech' && (
              <motion.div variants={container} initial="hidden" animate="show" className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
                {techStack.map((t) => (
                  <motion.div
                    key={t.name}
                    variants={item}
                    className="glass glass-hover flex aspect-square flex-col items-center justify-center gap-3 p-4"
                  >
                    <img src={techIcon(t)} alt="" className="h-10 w-10" loading="lazy" decoding="async" />
                    <span className="text-center font-mono text-[11px] font-medium text-gray-300">{t.name}</span>
                  </motion.div>
                ))}
              </motion.div>
            )}
            {tab === 'partners' && (
              <motion.div variants={container} initial="hidden" animate="show" className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {partners.map((p) => {
                  const Wrap = p.url ? 'a' : 'div'
                  return (
                    <motion.div key={p.name} variants={item}>
                      <Wrap
                        {...(p.url ? { href: p.url, target: '_blank', rel: 'noreferrer' } : {})}
                        className="glass glass-hover flex h-full items-center gap-4 p-5"
                      >
                        <span className="flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-white/10 text-lg font-extrabold text-white">
                          {p.logo ? <img src={p.logo} alt="" className="h-full w-full object-cover" loading="lazy" decoding="async" /> : p.name.slice(0, 1)}
                        </span>
                        <span className="min-w-0">
                          <span className="block truncate font-bold text-white">{p.name}</span>
                          {(p.type || p.location) && (
                            <span className="block truncate text-xs text-gray-400">{[p.type, p.location].filter(Boolean).join(' · ')}</span>
                          )}
                        </span>
                      </Wrap>
                    </motion.div>
                  )
                })}
                {partners.length === 0 && (
                  <motion.div variants={item} className="glass flex items-center gap-4 border-dashed p-5">
                    <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl border border-dashed border-white/20 text-2xl text-gray-500">+</span>
                    <span>
                      <span className="block font-bold text-white">Your hotel could be here</span>
                      <span className="block text-xs text-gray-400">Partner slots open. Let&apos;s talk.</span>
                    </span>
                  </motion.div>
                )}
              </motion.div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  )
}
