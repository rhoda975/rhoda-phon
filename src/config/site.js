// ============================================================
//  SITE CONTENT — edit this file to make the site yours.
// ============================================================

const WHATSAPP = '256769441382'

export const site = {
  name: 'Rhoda Phon',
  role: 'Hospitality Growth Operator & AI Automation Builder',
  bio: 'Hi! I help boutique hotels, resorts and getaways across East Africa fill more rooms with direct bookings. No upfront fees: I only earn when you do. My friendly AI tools spot where bookings slip away, so your holiday season (and every season after it) gets busier without a bigger ad budget.',
  language: 'en',

  brand: 'Rhoda Phon',
  tagline: 'Filling rooms with holiday cheer, one direct booking at a time.',
  status: 'Booking holiday partnerships now',

  // Typewriter roles in the hero
  roles: ['Your hospitality growth elf', 'AI automation builder', 'Direct booking strategist'],

  // Photos live in public/images/
  photos: {
    badge: '/images/badge.jpg',
    about: '/images/about-cutout.webp',
    aboutHover: '/images/about-cutout-hover.webp',
  },

  // 3D / mobile ID badge. showPhoto: true puts your photo (photos.badge) on the front.
  badge: {
    showPhoto: false,
    position: 'GROWTH OPERATOR',
    footer: ['HOSPITALITY', 'AI', 'GROWTH'],
  },

  whatsapp: WHATSAPP,
  socials: [
    { id: 'instagram', label: 'Instagram', handle: '@rhodasteve563', url: 'https://www.instagram.com/rhodasteve563/' },
    {
      id: 'whatsapp',
      label: 'WhatsApp',
      handle: 'Book a call',
      url: `https://wa.me/${WHATSAPP}?text=Hello%20Rhoda%2C%20I%20would%20like%20to%20book%20a%20call`,
    },
  ],
}

export const navLinks = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'portfolio', label: 'Portfolio' },
  { id: 'contact', label: 'Contact' },
]
