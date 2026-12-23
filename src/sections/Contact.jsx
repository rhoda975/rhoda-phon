import { useEffect, useRef, useState } from 'react'
import SectionHeading from '../components/SectionHeading'
import SectionGlow from '../components/SectionGlow'
import Reveal from '../components/Reveal'
import { Camera, Send, socialIcon, WhatsApp } from '../components/Icons'
import { site } from '../config/site'
import { supabase } from '../lib/supabase'
import timeAgo from '../lib/timeAgo'

const MAX_BYTES = 5 * 1024 * 1024
const field =
  'w-full rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm text-white placeholder-gray-500 outline-none transition focus:border-blue-500/60 focus:shadow-glow'

function ContactForm() {
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')
  const [status, setStatus] = useState(null)
  const [busy, setBusy] = useState(false)

  const submit = async (e) => {
    e.preventDefault()
    setBusy(true)
    setStatus(null)
    if (!supabase) {
      // No database configured: hand the message to WhatsApp so it still reaches Rhoda.
      const text = encodeURIComponent(`Hello Rhoda, ${message}\n\nMy email: ${email}`)
      window.open(`https://wa.me/${site.whatsapp}?text=${text}`, '_blank', 'noopener')
      setStatus({ ok: true, text: 'Opening WhatsApp to send your message…' })
      setBusy(false)
      return
    }
    const { error } = await supabase.from('messages').insert({ email, message })
    if (error) setStatus({ ok: false, text: 'Could not send. Please try again.' })
    else {
      setStatus({ ok: true, text: 'Message sent. Thank you!' })
      setEmail('')
      setMessage('')
    }
    setBusy(false)
  }

  return (
    <form onSubmit={submit} className="space-y-4">
      <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Your email" className={field} />
      <textarea required rows={5} value={message} onChange={(e) => setMessage(e.target.value)} placeholder="Tell me about your property…" className={`${field} resize-none`} />
      <button disabled={busy} className="btn-primary disabled:opacity-60">
        {busy ? 'Sending…' : 'Send Message'} <Send className="h-4 w-4" />
      </button>
      {status && <p className={`text-sm ${status.ok ? 'text-green-400' : 'text-amber-400'}`}>{status.text}</p>}
    </form>
  )
}

function Guestbook() {
  const [comments, setComments] = useState([])
  const [name, setName] = useState('')
  const [text, setText] = useState('')
  const [file, setFile] = useState(null)
  const [preview, setPreview] = useState(null)
  const [status, setStatus] = useState(null)
  const [busy, setBusy] = useState(false)
  const fileRef = useRef(null)

  useEffect(() => {
    supabase
      .from('comments')
      .select('*')
      .order('created_at', { ascending: false })
      .limit(50)
      .then(({ data }) => data && setComments(data))
  }, [])

  const pick = (e) => {
    const f = e.target.files?.[0]
    if (!f) return
    if (f.size > MAX_BYTES) {
      setStatus({ ok: false, text: 'Photo must be 5 MB or smaller.' })
      e.target.value = ''
      return
    }
    setStatus(null)
    setFile(f)
    setPreview(URL.createObjectURL(f))
  }

  const post = async (e) => {
    e.preventDefault()
    setBusy(true)
    setStatus(null)
    const author = name.trim() || 'Anonymous'
    let avatar_url = null
    if (file) {
      const path = `${Date.now()}-${file.name.replace(/[^\w.-]/g, '_')}`
      const up = await supabase.storage.from('avatars').upload(path, file)
      if (!up.error) avatar_url = supabase.storage.from('avatars').getPublicUrl(path).data.publicUrl
    }
    const { data, error } = await supabase.from('comments').insert({ name: author, message: text, avatar_url }).select().single()
    if (error) setStatus({ ok: false, text: 'Could not post. Please try again.' })
    else {
      setComments((c) => [data, ...c])
      setText('')
      setFile(null)
      setPreview(null)
      if (fileRef.current) fileRef.current.value = ''
    }
    setBusy(false)
  }

  return (
    <div className="glass p-6">
      <h3 className="text-xl font-extrabold text-white">Leave a comment</h3>
      <form onSubmit={post} className="mt-4 space-y-3">
        <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Your name" maxLength={40} className={field} />
        <textarea required rows={3} value={text} onChange={(e) => setText(e.target.value)} placeholder="Write a comment…" maxLength={500} className={`${field} resize-none`} />
        <div className="flex flex-wrap items-center gap-3">
          <label className="flex cursor-pointer items-center gap-2 rounded-full border border-white/10 px-4 py-2 text-xs text-gray-300 transition hover:border-blue-500/50">
            {preview ? <img src={preview} alt="" className="h-5 w-5 rounded-full object-cover" /> : <Camera className="h-4 w-4" />}
            Profile photo (max 5 MB)
            <input ref={fileRef} type="file" accept="image/*" onChange={pick} className="hidden" />
          </label>
          <button disabled={busy} className="btn-primary ml-auto py-2.5 disabled:opacity-60">{busy ? 'Posting…' : 'Post Comment'}</button>
        </div>
        {status && <p className={`text-xs ${status.ok ? 'text-green-400' : 'text-amber-400'}`}>{status.text}</p>}
      </form>

      <ul className="mt-6 max-h-96 space-y-4 overflow-y-auto pr-1">
        {comments.length === 0 && <li className="text-sm text-gray-500">No comments yet. Be the first!</li>}
        {comments.map((c) => (
          <li key={c.id} className="flex gap-3">
            {c.avatar_url ? (
              <img src={c.avatar_url} alt="" className="h-10 w-10 shrink-0 rounded-full object-cover" />
            ) : (
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-blue-500/20 font-bold text-blue-300">{c.name?.[0]?.toUpperCase() || '?'}</div>
            )}
            <div className="min-w-0">
              <p className="text-sm font-semibold text-white">
                {c.name} <span className="ml-1 text-xs font-normal text-gray-500">{timeAgo(c.created_at)}</span>
              </p>
              <p className="break-words text-sm text-gray-400">{c.message}</p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}

/** Shown instead of the guestbook until Supabase keys are added. */
function CallCard() {
  const wa = site.socials.find((s) => s.id === 'whatsapp')
  return (
    <div className="glass flex h-full flex-col justify-center p-8">
      <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-green-500/15 text-green-400">
        <WhatsApp className="h-6 w-6" />
      </span>
      <h3 className="mt-5 text-2xl font-extrabold text-white">Let’s make your season bright</h3>
      <p className="mt-3 text-sm leading-relaxed text-gray-400">
        Say hi on WhatsApp and book a quick call. We will look at where your direct bookings slip away and how a zero-upfront, revenue-share partnership could fill your rooms this holiday season.
      </p>
      <a href={wa?.url} target="_blank" rel="noreferrer" className="btn-primary mt-6 w-fit">
        Book a friendly call <Send className="h-4 w-4" />
      </a>
    </div>
  )
}

export default function Contact({ active }) {
  return (
    <section id="contact" className="relative mx-auto max-w-6xl px-6 py-28">
      <SectionGlow />
      <SectionHeading index="03" label="Contact" title="Say hello" id="contact" active={active} />
      <div className="mt-14 grid gap-10 lg:grid-cols-2">
        <Reveal x={-30}>
          <ContactForm />
          <p className="mb-3 mt-12 font-mono text-[11px] font-medium tracking-[0.25em] text-gray-500">SAY HI ON</p>
          <div className="space-y-3">
            {site.socials.map((s) => {
              const Icon = socialIcon[s.id]
              return (
                <a key={s.id} href={s.url} target="_blank" rel="noreferrer" className="glass glass-hover flex items-center gap-4 p-4">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-500/15 text-blue-300"><Icon className="h-5 w-5" /></span>
                  <span>
                    <span className="block text-sm font-bold text-white">{s.label}</span>
                    <span className="block text-xs text-gray-500">{s.handle}</span>
                  </span>
                </a>
              )
            })}
          </div>
        </Reveal>
        <Reveal x={30} delay={0.08}>
          {supabase ? <Guestbook /> : <CallCard />}
        </Reveal>
      </div>
    </section>
  )
}
