/**
 * Lightweight snowfall for a fixed full-screen canvas.
 *  - flakes are pre-drawn sprites (no gradients or shadows per frame)
 *  - 3 depth layers: far flakes are small, slow and faint; near flakes are big, soft and quick
 *  - gentle sway + a little scroll/mouse parallax
 *  - fewer flakes, lower resolution and 30 fps on phones, so Android stays smooth
 *  - pauses when the tab is hidden; still image if the visitor prefers reduced motion
 */
export function startSnow(canvas) {
  if (!canvas) return () => {}
  const ctx = canvas.getContext('2d', { alpha: true })
  if (!ctx) return () => {}

  const coarse = window.matchMedia('(hover: none), (pointer: coarse)').matches
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const lowEnd = (navigator.deviceMemory && navigator.deviceMemory <= 4) || (navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 4)
  const dprCap = coarse ? 1 : 1.5
  const frameMs = coarse || lowEnd ? 1000 / 30 : 1000 / 60

  // ---- sprites ----
  const dot = document.createElement('canvas')
  dot.width = dot.height = 64
  {
    const c = dot.getContext('2d')
    const g = c.createRadialGradient(32, 32, 0, 32, 32, 32)
    g.addColorStop(0, 'rgba(255,255,255,1)')
    g.addColorStop(0.35, 'rgba(255,255,255,.85)')
    g.addColorStop(1, 'rgba(255,255,255,0)')
    c.fillStyle = g
    c.fillRect(0, 0, 64, 64)
  }
  const flake = document.createElement('canvas')
  flake.width = flake.height = 96
  {
    const c = flake.getContext('2d')
    c.translate(48, 48)
    c.strokeStyle = 'rgba(255,255,255,.95)'
    c.lineCap = 'round'
    for (let i = 0; i < 6; i++) {
      c.save()
      c.rotate((i * Math.PI) / 3)
      c.lineWidth = 4
      c.beginPath()
      c.moveTo(0, 0)
      c.lineTo(0, -38)
      c.stroke()
      c.lineWidth = 3
      c.beginPath()
      c.moveTo(0, -22)
      c.lineTo(-9, -31)
      c.moveTo(0, -22)
      c.lineTo(9, -31)
      c.stroke()
      c.restore()
    }
  }

  let W = 0
  let H = 0
  let flakes = []
  let scrollY = window.scrollY
  let mouseX = 0
  let raf = 0
  let last = 0
  let running = false

  const make = (layer, randomY = true) => {
    // layer 0 = far, 1 = mid, 2 = near
    const size = layer === 0 ? 3 + Math.random() * 3 : layer === 1 ? 6 + Math.random() * 5 : 12 + Math.random() * 10
    return {
      layer,
      x: Math.random() * W,
      y: randomY ? Math.random() * H : -size - Math.random() * 40,
      size,
      vy: (layer === 0 ? 18 : layer === 1 ? 32 : 52) * (0.75 + Math.random() * 0.5),
      sway: 8 + Math.random() * 22,
      freq: 0.4 + Math.random() * 0.8,
      phase: Math.random() * Math.PI * 2,
      alpha: layer === 0 ? 0.55 : layer === 1 ? 0.75 : 0.9,
      sprite: layer === 2 && Math.random() < 0.55 ? flake : dot,
      spin: (Math.random() - 0.5) * 0.8,
      rot: Math.random() * 6.28,
    }
  }

  const build = () => {
    const base = Math.min(150, Math.max(50, (W * H) / 13000))
    const total = Math.round(coarse || lowEnd ? Math.min(base, 70) * 0.8 : base)
    flakes = []
    for (let i = 0; i < total; i++) {
      const r = Math.random()
      flakes.push(make(r < 0.5 ? 0 : r < 0.85 ? 1 : 2))
    }
  }

  const resize = (force) => {
    const w = window.innerWidth
    const h = window.innerHeight
    // phones fire resize when the address bar hides: ignore small height changes so we never reallocate mid-scroll
    if (!force && w === W && Math.abs(h - H) < 140) return
    const dpr = Math.min(window.devicePixelRatio || 1, dprCap)
    W = w
    H = h
    canvas.width = Math.round(W * dpr)
    canvas.height = Math.round(H * dpr)
    canvas.style.width = `${W}px`
    canvas.style.height = `${H}px`
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    build()
    draw(0)
  }

  const draw = (t) => {
    ctx.clearRect(0, 0, W, H)
    for (const f of flakes) {
      const par = (f.layer + 1) * 0.04
      const x = f.x + Math.sin(t * f.freq + f.phase) * f.sway + mouseX * par * 30
      const y = f.y + (scrollY * par * 0.5)
      const yy = ((y % (H + 60)) + (H + 60)) % (H + 60) - 30
      ctx.globalAlpha = f.alpha
      if (f.sprite === flake) {
        ctx.save()
        ctx.translate(x, yy)
        ctx.rotate(f.rot)
        ctx.drawImage(f.sprite, -f.size / 2, -f.size / 2, f.size, f.size)
        ctx.restore()
      } else {
        ctx.drawImage(f.sprite, x - f.size / 2, yy - f.size / 2, f.size, f.size)
      }
    }
    ctx.globalAlpha = 1
  }

  let time = 0
  const loop = (now) => {
    raf = requestAnimationFrame(loop)
    if (now - last < frameMs - 1) return
    const dt = Math.min(0.05, (now - last) / 1000 || 0.016)
    last = now
    time += dt
    for (const f of flakes) {
      f.y += f.vy * dt
      f.rot += f.spin * dt
      if (f.y > H + 60) f.y -= H + 60
    }
    draw(time)
  }

  const start = () => {
    if (running || reduced) return
    running = true
    last = performance.now()
    raf = requestAnimationFrame(loop)
  }
  const stop = () => {
    running = false
    cancelAnimationFrame(raf)
  }

  const onVis = () => (document.hidden ? stop() : start())
  const onScroll = () => {
    scrollY = window.scrollY
    if (reduced) draw(0)
  }
  const onMouse = (e) => {
    mouseX = (e.clientX / W - 0.5) * 2
  }
  let rt
  const onResize = () => {
    clearTimeout(rt)
    rt = setTimeout(() => resize(false), 150)
  }

  resize(true)
  start()
  document.addEventListener('visibilitychange', onVis)
  window.addEventListener('scroll', onScroll, { passive: true })
  window.addEventListener('resize', onResize)
  if (!coarse) window.addEventListener('mousemove', onMouse, { passive: true })

  return () => {
    stop()
    clearTimeout(rt)
    document.removeEventListener('visibilitychange', onVis)
    window.removeEventListener('scroll', onScroll)
    window.removeEventListener('resize', onResize)
    window.removeEventListener('mousemove', onMouse)
  }
}
