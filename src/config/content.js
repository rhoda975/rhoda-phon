// ============================================================
//  PORTFOLIO CONTENT
//  Empty lists (education, certificates, achievements) are hidden automatically.
//  Add items to show them.
// ============================================================

export const about = {
  greeting: 'Hi, I’m',
  paragraphs: [
    'I partner with **boutique hotels, resorts, and getaway properties** across **East Africa** on a **zero-upfront, revenue-share model** to turn empty rooms into consistent direct bookings.',
    'By combining **conversion-focused positioning** with custom **AI lead-generation and auditing systems**, I help hospitality owners uncover hidden booking gaps and scale occupancy **without increasing ad spend**.',
  ],
}

// icon: zap | layers | code
export const approach = [
  {
    icon: 'zap',
    title: 'Zero upfront',
    text: 'No upfront fees. A revenue-share model keeps my incentives aligned with yours.',
  },
  {
    icon: 'layers',
    title: 'Conversion-first positioning',
    text: 'Sharpening how your property is presented so more visitors book direct instead of leaving.',
  },
  {
    icon: 'code',
    title: 'AI lead generation & audits',
    text: 'Custom systems that find opportunities and surface hidden booking gaps, without raising ad spend.',
  },
]

// Example entry:  { logo: 'UN', school: 'University Name', program: 'Your Program', years: '2020 – 2024' }
export const education = []

// icon: code | clock | zap | layers | award | trophy.  prefix is shown before the number.
export const stats = [
  { id: 'briefs', label: 'Audit briefs generated daily', value: 10, icon: 'clock' },
  { id: 'upfront', label: 'Upfront fees for partners', value: 0, prefix: '$', icon: 'zap' },
  { id: 'tools', label: 'Core tools in the automation stack', value: 4, icon: 'layers' },
]

// Songs live in public/audio/tracks/. `url` is your Spotify playlist.
export const music = {
  heading: 'A little music. A lot of ideas.',
  text: 'Good tracks keep me in flow while I build and plan. Press play, this is what is on rotation lately.',
  linkLabel: 'Open in Spotify',
  url: 'https://open.spotify.com/playlist/5fuQGc52LRuVmcU01pycCr',
  playlist: 'Daily Rotation',
  tracks: [
    { title: 'Aint In LA', artist: 'AD LA', time: '0:05', src: '/audio/tracks/ad-la-aint-in-la.mp3' },
    { title: 'live more, love more', artist: 'Cat Burns', time: '2:38', src: '/audio/tracks/cat-burns-live-more-love-more.mp3' },
    { title: 'expectations (feat. Chappell Roan)', artist: 'Olivia Rodrigo', time: '4:53', src: '/audio/tracks/olivia-rodrigo-expectations.mp3' },
    { title: 'labour', artist: 'Paris Paloma', time: '4:05', src: '/audio/tracks/paris-paloma-labour.mp3' },
    { title: 'Asiwaju', artist: 'Ruger', time: '3:37', src: '/audio/tracks/ruger-asiwaju.mp3' },
  ],
}

// If `image` is empty the site draws a pipeline panel instead. Add a screenshot path (e.g. '/images/projects/one.png') to use it.
export const projects = [
  {
    slug: 'east-african-hospitality-ai-lead-audit-agent',
    title: 'East African Hospitality AI Lead & Audit Agent',
    description:
      'An automated Python prospecting and auditing pipeline that discovers hotels and getaway properties across East Africa, analyzes their websites for booking and conversion leaks, and generates 10 daily custom audit briefs with tailored WhatsApp outreach scripts directly into Google Docs.',
    image: '',
    tech: ['Python', 'Gemini API', 'Google Docs API', 'Google OAuth'],
    demo: '',
    repo: 'https://github.com/rhoda975', // replace with the exact repository link
    pipeline: [
      { fn: 'discover', title: 'Discover', text: 'Finds hotels and getaway properties across East Africa.' },
      { fn: 'audit', title: 'Audit', text: 'Analyzes each property’s website for booking and conversion leaks.' },
      { fn: 'generate', title: 'Generate', text: 'Turns the findings into a custom audit brief with a tailored WhatsApp outreach script.' },
      { fn: 'deliver', title: 'Deliver', text: 'Writes 10 briefs a day straight into Google Docs, authorized through Google OAuth.' },
    ],
  },
]

// Example entry:  { title: 'Certificate name', image: '/images/certs/name.png' }
export const certificates = []
export const achievements = []

// Hotels / businesses you currently partner with. Add one object per partner, e.g.
// { name: 'Lake View Lodge', type: 'Boutique hotel', location: 'Entebbe, Uganda', url: 'https://example.com', logo: '/images/partners/lakeview.png' }
// `type`, `location`, `url` and `logo` are all optional. While the list is empty a placeholder card shows.
export const partners = [
  { name: 'Sunland Hotel', type: 'Hotel', location: 'Juba, South Sudan' },
]

// Logos come from the free Simple Icons CDN (slug + hex colour)
export const techStack = [
  { name: 'Python', slug: 'python', color: '3776AB' },
  { name: 'Gemini API', slug: 'googlegemini', color: '8E75B2' },
  { name: 'Google Docs API', slug: 'googledocs', color: '4285F4' },
  { name: 'Google OAuth', slug: 'google', color: '4285F4' },
  { name: 'React', slug: 'react', color: '61DAFB' },
  { name: 'JavaScript', slug: 'javascript', color: 'F7DF1E' },
  { name: 'HTML5', slug: 'html5', color: 'E34F26' },
  { name: 'CSS3', slug: 'css3', color: '1572B6' },
  { name: 'Supabase', slug: 'supabase', color: '3FCF8E' },
  { name: 'Git', slug: 'git', color: 'F05032' },
  { name: 'GitHub', slug: 'github', color: 'FFFFFF' },
  { name: 'Vite', slug: 'vite', color: '646CFF' },
  { name: 'Vercel', slug: 'vercel', color: 'FFFFFF' },
]

export const techIcon = (t) => `https://cdn.simpleicons.org/${t.slug}/${t.color}`
export const findTech = (name) => techStack.find((t) => t.name === name) || { name, slug: 'googlecloud', color: '60A5FA' }
