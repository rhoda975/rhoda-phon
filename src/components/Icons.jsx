const base = { fill: 'none', stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round' }
const S = ({ children, className = 'h-4 w-4', ...p }) => (
  <svg viewBox="0 0 24 24" className={className} {...base} {...p}>{children}</svg>
)

export const GitHub = ({ className = 'h-5 w-5' }) => (
  <svg viewBox="0 0 24 24" className={className} fill="currentColor">
    <path d="M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.52-1.33-1.28-1.69-1.28-1.69-1.04-.71.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.76 2.7 1.25 3.36.96.1-.75.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.42-2.7 5.39-5.26 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5Z" />
  </svg>
)
export const Instagram = ({ className = 'h-5 w-5' }) => (
  <S className={className}><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="1" fill="currentColor" /></S>
)
export const TikTok = ({ className = 'h-5 w-5' }) => (
  <svg viewBox="0 0 24 24" className={className} fill="currentColor">
    <path d="M16.6 3c.3 2.4 1.7 3.9 4 4v3.1a7.4 7.4 0 0 1-4-1.2v6.3a5.7 5.7 0 1 1-5.7-5.7c.3 0 .6 0 .9.1v3.2a2.6 2.6 0 1 0 1.8 2.4V3h3Z" />
  </svg>
)
export const WhatsApp = ({ className = 'h-5 w-5' }) => (
  <S className={className}><path d="M3 21l1.65-4.8A9 9 0 1 1 8 19.5L3 21Z" /><path d="M9 9.5c.4 2.2 2.3 4.1 4.5 4.5l1.2-1.2a.8.8 0 0 1 .8-.2l1.4.5a.8.8 0 0 1 .5.8V15a1 1 0 0 1-1 1C11.5 16 8 12.5 8 9a1 1 0 0 1 1-1h1.2" /></S>
)
export const socialIcon = { github: GitHub, instagram: Instagram, tiktok: TikTok, whatsapp: WhatsApp }

export const Arrow = ({ className }) => <S className={className}><path d="M5 12h14M13 6l6 6-6 6" /></S>
export const ArrowUp = ({ className }) => <S className={className}><path d="M12 19V5M6 11l6-6 6 6" /></S>
export const Back = ({ className }) => <S className={className}><path d="M19 12H5M11 6l-6 6 6 6" /></S>
export const Send = ({ className }) => <S className={className}><path d="m22 2-7 20-4-9-9-4 20-7ZM22 2 11 13" /></S>
export const Folder = ({ className }) => <S className={className}><path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7Z" /></S>
export const Award = ({ className }) => <S className={className}><circle cx="12" cy="9" r="6" /><path d="m8.5 14-1.5 8 5-3 5 3-1.5-8" /></S>
export const Trophy = ({ className }) => <S className={className}><path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0V4ZM7 6H4v1a3 3 0 0 0 3 3M17 6h3v1a3 3 0 0 1-3 3" /></S>
export const Code = ({ className }) => <S className={className}><path d="m16 18 6-6-6-6M8 6l-6 6 6 6" /></S>
export const Play = ({ className }) => <svg viewBox="0 0 24 24" className={className} fill="currentColor"><path d="M8 5v14l11-7z" /></svg>
export const Pause = ({ className }) => <svg viewBox="0 0 24 24" className={className} fill="currentColor"><path d="M7 5h4v14H7zM13 5h4v14h-4z" /></svg>
export const External = ({ className }) => <S className={className}><path d="M14 4h6v6M20 4 10 14M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5" /></S>
export const Camera = ({ className }) => <S className={className}><path d="M4 8h3l2-3h6l2 3h3v11H4V8Z" /><circle cx="12" cy="13" r="3.5" /></S>
export const SkipNext = ({ className }) => <svg viewBox="0 0 24 24" className={className} fill="currentColor"><path d="M6 5v14l9-7zM17 5h2v14h-2z" /></svg>
export const SkipPrev = ({ className }) => <svg viewBox="0 0 24 24" className={className} fill="currentColor"><path d="M18 5v14l-9-7zM5 5h2v14H5z" /></svg>
export const Zap = ({ className }) => <S className={className}><path d="M13 2 4 14h7l-1 8 9-12h-7l1-8Z" /></S>
export const Clock = ({ className }) => <S className={className}><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></S>
export const Layers = ({ className }) => <S className={className}><path d="m12 3 9 5-9 5-9-5 9-5ZM3 13l9 5 9-5M3 17.5l9 5 9-5" /></S>

export const Handshake = (props) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="m11 17 2 2a1 1 0 0 0 3-3" />
    <path d="m14 14 2.5 2.5a1 1 0 0 0 3-3l-3.9-3.9a3 3 0 0 0-4.2 0l-.9.9a1.5 1.5 0 0 1-2.1 0 1.5 1.5 0 0 1 0-2.1L10 5.5" />
    <path d="m21 3 1 11h-2" />
    <path d="M3 3 2 14l6.5 6.5a1 1 0 1 0 3-3" />
    <path d="M3 4h8" />
  </svg>
)
