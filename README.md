# Rhoda Phon: Portfolio

React + Vite, Tailwind, Framer Motion, React Three Fiber + Rapier (3D lanyard badge), optional Supabase.

## Run it

```bash
npm install
npm run dev      # opens http://localhost:5173
npm run build    # production build in /dist
```

## Add your songs

Put five MP3s in `public/audio/tracks/` named exactly as listed in `PUT-SONGS-HERE.txt`.
The navbar speaker and the music card share one player.

## Edit your content

| What | Where |
| --- | --- |
| Name, role, bio, status chip, typewriter roles, photos, social links | `src/config/site.js` |
| About text, "how I work", stats, playlist, projects, tech stack | `src/config/content.js` |
| Education, certificates, achievements | same file: empty lists are hidden, add items to show them |
| Photos | `public/images/` (`badge.jpg`, `about-cutout.webp`, `about-cutout-hover.webp`) |
| Project screenshot | set `image: '/images/projects/name.png'` on the project (otherwise a pipeline panel is drawn) |
| ID badge text (position, footer words) and `showPhoto` | `badge` in `src/config/site.js` |
| Colors / fonts | `tailwind.config.js`. Palette: #270D20 plum, #7B2857 deep rose, #D95B96 pink, #F3ADC9 light pink, #FFF0F6 blush. The blue/indigo/violet/gray scales are remapped to it there. |

## Optional: Supabase (guestbook + saved messages)

Without keys, the contact form opens WhatsApp with your message and the guestbook is replaced by a "Book a call" card.
To turn the guestbook on: create a free project at supabase.com, run `supabase/schema.sql` in the SQL editor,
copy `.env.example` to `.env`, paste the Project URL and anon key, restart `npm run dev`.

## Performance notes

- No `backdrop-filter` on cards, no blur animations, static CSS glows, CSS-only marquee.
- The 3D scene loads lazily, pauses when scrolled out of view, and falls back to a 2D badge on phones, reduced-motion, no-WebGL, or any 3D error.

## Publish (Vercel + your own domain)

1. Test the production build first: `npm run build` (must finish without errors).
2. Push the project to a GitHub repository (`node_modules` and `.env` are already git-ignored).
3. On vercel.com choose Add New > Project, import the repo. Vercel detects Vite automatically (build `npm run build`, output `dist`).
4. If you use Supabase, add `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` under Settings > Environment Variables, then redeploy.
5. Project > Settings > Domains > add your domain and set the DNS records Vercel shows at your domain registrar.

`vercel.json` and `public/_redirects` make links like `/project/...` keep working on refresh.
