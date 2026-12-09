// ============================================================
//  SITE CONTENT — edit this file to make the site yours.
// ============================================================

const WHATSAPP = '256769441382'

export const site = {
  name: 'Rhoda Phon',
  role: 'Hospitality Growth Operator & AI Automation Builder',
  bio: 'I partner with boutique hotels, resorts, and getaway properties across East Africa on a zero-upfront, revenue-share model to turn empty rooms into consistent direct bookings. By combining conversion-focused positioning with custom AI lead-generation and auditing systems, I help hospitality owners uncover hidden booking gaps and scale occupancy without increasing ad spend.',
  language: 'en',

  brand: 'Rhoda Phon',
  tagline: 'Turning empty rooms into direct bookings.',
  status: 'Open for hotel partnerships',

  // Typewriter roles in the hero
  roles: ['Hospitality Growth Operator', 'AI Automation Builder', 'Direct Booking Strategist'],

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
