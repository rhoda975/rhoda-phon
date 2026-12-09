import { music } from '../config/content'

// Official Spotify embed. Visitors not logged in to Spotify hear 30-second previews.
export default function SpotifyEmbed() {
  const id = music.url.match(/playlist\/([A-Za-z0-9]+)/)?.[1]
  if (!id) return null
  return (
    <div className="w-full max-w-md overflow-hidden rounded-2xl border border-white/10 md:ml-auto">
      <iframe
        title="Spotify playlist"
        src={`https://open.spotify.com/embed/playlist/${id}?utm_source=generator&theme=0`}
        width="100%"
        height="380"
        frameBorder="0"
        allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
        loading="lazy"
        className="block"
      />
    </div>
  )
}
