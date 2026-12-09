import { ArrowUp, socialIcon } from '../components/Icons'
import { navLinks, site } from '../config/site'

export default function Footer({ goTo }) {
  return (
    <footer className="border-t border-white/10 bg-black/20 backdrop-blur-xl">
      <div className="mx-auto grid max-w-6xl gap-10 px-6 py-14 sm:grid-cols-3">
        <div>
          <p className="text-xl font-extrabold text-white">{site.brand}</p>
          <p className="mt-2 max-w-xs text-sm text-gray-500">{site.tagline}</p>
        </div>
        <div>
          <p className="mb-3 text-sm font-bold text-white">Navigation</p>
          <ul className="space-y-2 text-sm text-gray-400">
            {navLinks.map((l) => (
              <li key={l.id}><button onClick={() => goTo(l.id)} className="transition hover:text-blue-400">{l.label}</button></li>
            ))}
          </ul>
        </div>
        <div>
          <p className="mb-3 text-sm font-bold text-white">Connect</p>
          <div className="flex gap-3">
            {site.socials.map((s) => {
              const Icon = socialIcon[s.id]
              return (
                <a key={s.id} href={s.url} target="_blank" rel="noreferrer" aria-label={s.label} className="glass glass-hover flex h-10 w-10 items-center justify-center text-gray-300 hover:text-white">
                  <Icon className="h-4 w-4" />
                </a>
              )
            })}
          </div>
        </div>
      </div>
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 border-t border-white/5 px-6 py-5 text-xs text-gray-500">
        <p>© {new Date().getFullYear()} {site.brand}. All rights reserved.</p>
        <button onClick={() => goTo('home')} className="flex items-center gap-1.5 transition hover:text-blue-400">
          Back to top <ArrowUp className="h-3.5 w-3.5" />
        </button>
      </div>
    </footer>
  )
}
