import { Link, useNavigate, useParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import ProjectVisual from '../components/ProjectVisual'
import { Back, Code, External } from '../components/Icons'
import { findTech, projects, techIcon } from '../config/content'

export default function ProjectDetail() {
  const { slug } = useParams()
  const navigate = useNavigate()
  const project = projects.find((p) => p.slug === slug)

  const back = () => {
    navigate('/')
    setTimeout(() => document.getElementById('portfolio')?.scrollIntoView({ behavior: 'smooth' }), 450)
  }

  if (!project) {
    return (
      <main className="flex min-h-screen flex-col items-center justify-center gap-4 px-6 text-center">
        <p className="eyebrow">404</p>
        <p className="text-3xl font-extrabold text-white">Page not found</p>
        <Link to="/" className="btn-primary">Go home</Link>
      </main>
    )
  }

  return (
    <main className="mx-auto min-h-screen max-w-6xl px-6 pb-24 pt-32">
      <div className="flex flex-wrap items-center gap-4">
        <button onClick={back} className="glass glass-hover flex items-center gap-2 px-4 py-2 text-sm font-semibold text-gray-200">
          <Back className="h-4 w-4" /> Back
        </button>
        <p className="font-mono text-xs text-gray-500">
          <button onClick={back} className="hover:text-blue-400">Projects</button>
          <span className="mx-2">&gt;</span>
          <span className="text-gray-300">{project.title}</span>
        </p>
      </div>

      <div className="mt-10 grid items-start gap-12 lg:grid-cols-2">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
          <p className="eyebrow">Case study</p>
          <h1 className="mt-3 text-4xl font-extrabold leading-tight text-white sm:text-5xl">{project.title}</h1>
          <p className="mt-5 text-sm leading-relaxed text-gray-400">{project.description}</p>

          <h2 className="mb-3 mt-8 text-lg font-extrabold text-white">Technologies Used</h2>
          <div className="flex flex-wrap gap-2">
            {project.tech.map((n) => {
              const t = findTech(n)
              return (
                <span key={n} className="glass flex items-center gap-2 px-3 py-1.5 font-mono text-xs font-medium text-gray-200">
                  <img src={techIcon(t)} alt="" className="h-4 w-4" /> {n}
                </span>
              )
            })}
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            {project.demo && (
              <a href={project.demo} target="_blank" rel="noreferrer" className="btn-primary">
                Live Demo <External className="h-4 w-4" />
              </a>
            )}
            <a href={project.repo} target="_blank" rel="noreferrer" className={project.demo ? 'btn-outline' : 'btn-primary'}>
              Source Code <Code className="h-4 w-4" />
            </a>
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.1 }}>
          <div className="glass overflow-hidden p-2 shadow-glow">
            <div className="overflow-hidden rounded-xl">
              <ProjectVisual project={project} />
            </div>
          </div>
        </motion.div>
      </div>

      {project.pipeline && (
        <div className="mt-20">
          <p className="eyebrow">How it works</p>
          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {project.pipeline.map((s, i) => (
              <motion.div
                key={s.fn}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="glass glass-hover p-5"
              >
                <p className="font-mono text-xs text-blue-400">0{i + 1}</p>
                <p className="mt-2 text-lg font-bold text-white">{s.title}</p>
                <p className="mt-2 text-sm leading-relaxed text-gray-400">{s.text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      )}
    </main>
  )
}
