import { site } from '../config/site'

/** CSS version of the badge for phones / no-WebGL / 3D failure. Same design as the 3D badge. */
export default function Badge2D() {
  const b = site.badge || {}
  const initials = site.name.split(' ').map((w) => w[0]).join('')
  const role = (b.position || 'GROWTH OPERATOR').split(' ')
  const half = Math.ceil(role.length / 2)
  const footer = b.footer || ['HOSPITALITY', 'AI', 'GROWTH']

  return (
    <div className="flex flex-col items-center">
      {/* strap + clasp */}
      <div className="h-28 w-14 bg-[#D95B96]" />
      <div className="-mt-1 flex flex-col items-center">
        <span className="h-4 w-4 rounded-full border-2 border-[#cfd3da]" />
        <span className="-mt-0.5 h-8 w-2.5 rounded-sm bg-[#cfd3da]" />
        <span className="-mt-1 h-3.5 w-3.5 rounded-full border-2 border-[#cfd3da]" />
      </div>

      <div
        className="badge-swing relative -mt-3 h-[22rem] w-[13.5rem] overflow-hidden rounded-3xl shadow-[0_20px_50px_-15px_rgba(217,91,150,.6)]"
        style={{
          background:
            'radial-gradient(260px 260px at 90% 8%, rgba(255,224,238,.95), rgba(243,173,201,.45) 45%, transparent 100%), radial-gradient(240px 240px at 30% 72%, rgba(217,91,150,.85), transparent 100%), linear-gradient(180deg, #270D20 70%, #14050f)',
          transformOrigin: 'top center',
        }}
      >
        <span className="absolute left-[-14px] top-4 text-[11rem] font-black leading-none text-[#3c0e2c]/40">{initials}</span>
        <span className="absolute left-1/2 top-3 h-3.5 w-3.5 -translate-x-1/2 rounded-full bg-[#170612] ring-1 ring-white/25" />
        <div className="absolute inset-x-5 bottom-5 text-white">
          <p className="text-2xl font-extrabold leading-tight">{site.name.toUpperCase()}</p>
          <div className="my-2 h-px bg-white/70" />
          <div className="flex items-end justify-between">
            <span className="text-[9px] tracking-widest">POSITION</span>
            <span className="text-right text-sm font-extrabold leading-tight">
              {role.slice(0, half).join(' ')}
              <br />
              {role.slice(half).join(' ')}
            </span>
          </div>
          <div className="my-2 h-px bg-white/70" />
          <div className="flex justify-between text-[8px] tracking-[0.15em]">
            {footer.map((w) => (
              <span key={w}>{w}</span>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
