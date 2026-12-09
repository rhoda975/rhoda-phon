/**
 * Starfield engine (plain canvas, cheap): three depth layers with scroll + mouse parallax,
 * twinkling, a few soft glowing stars (pre-rendered sprite) and shooting stars.
 * Returns a cleanup function.
 */
export function startStars(canvas) {
  const ctx = canvas.getContext('2d')
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  let w = 0
  let h = 0
  let stars = []
  let glows = []
  let shooters = []
  let raf = 0
  let nextShooter = performance.now() + 1800
  let shift = window.scrollY
  let mx = 0
  let my = 0
  let tmx = 0
  let tmy = 0

  // soft glow sprite, drawn once
  const sprite = document.createElement('canvas')
  sprite.width = sprite.height = 64
  const sg = sprite.getContext('2d')
  const grad = sg.createRadialGradient(32, 32, 0, 32, 32, 32)
  grad.addColorStop(0, 'rgba(255,255,255,1)')
  grad.addColorStop(0.12, 'rgba(255,220,235,.9)')
  grad.addColorStop(0.35, 'rgba(243,173,201,.25)')
  grad.addColorStop(1, 'rgba(217,91,150,0)')
  sg.fillStyle = grad
  sg.fillRect(0, 0, 64, 64)

  const palette = ['#ffffff', '#FFF0F6', '#F3ADC9', '#ffd9e8']

  const resize = () => {
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5)
    w = window.innerWidth
    h = window.innerHeight
    canvas.width = w * dpr
    canvas.height = h * dpr
    canvas.style.width = w + 'px'
    canvas.style.height = h + 'px'
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    const count = Math.min(300, Math.floor((w * h) / 6000))
    stars = Array.from({ length: count }, () => {
      const layer = Math.random() < 0.55 ? 0 : Math.random() < 0.7 ? 1 : 2 // far, mid, near
      return {
        x: Math.random() * w,
        y: Math.random() * h,
        layer,
        size: layer === 0 ? 1 : layer === 1 ? 1.5 : 2.2,
        base: layer === 0 ? 0.35 : layer === 1 ? 0.55 : 0.8,
        speed: 0.6 + Math.random() * 1.8,
        phase: Math.random() * Math.PI * 2,
        color: palette[Math.floor(Math.random() * palette.length)],
      }
    })
    glows = Array.from({ length: Math.min(14, Math.floor(w / 110)) }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      r: 9 + Math.random() * 14,
      speed: 0.4 + Math.random() * 0.8,
      phase: Math.random() * Math.PI * 2,
    }))
  }

  const PAR = [0.03, 0.08, 0.16] // scroll parallax per layer
  const MOUSE = [4, 10, 20] // mouse parallax px per layer

  const draw = (t) => {
    shift += (window.scrollY - shift) * 0.09
    mx += (tmx - mx) * 0.05
    my += (tmy - my) * 0.05
    ctx.clearRect(0, 0, w, h)

    const time = t / 1000
    for (const s of stars) {
      const a = reduce ? s.base : s.base + Math.sin(time * s.speed + s.phase) * 0.35
      const y = (((s.y - shift * PAR[s.layer] - my * MOUSE[s.layer]) % h) + h) % h
      const x = (((s.x - mx * MOUSE[s.layer]) % w) + w) % w
      ctx.globalAlpha = Math.max(0.06, Math.min(1, a))
      ctx.fillStyle = s.color
      ctx.fillRect(x, y, s.size, s.size)
    }

    for (const g of glows) {
      const a = reduce ? 0.7 : 0.55 + Math.sin(time * g.speed + g.phase) * 0.35
      const y = (((g.y - shift * 0.1 - my * 14) % h) + h) % h
      const x = (((g.x - mx * 14) % w) + w) % w
      ctx.globalAlpha = Math.max(0.1, Math.min(1, a))
      ctx.drawImage(sprite, x - g.r, y - g.r, g.r * 2, g.r * 2)
    }
    ctx.globalAlpha = 1

    if (!reduce) {
      if (t > nextShooter) {
        const fromRight = Math.random() > 0.5
        shooters.push({
          x: fromRight ? w * (0.4 + Math.random() * 0.6) : Math.random() * w * 0.6,
          y: -10 + Math.random() * h * 0.25,
          vx: (fromRight ? -1 : 1) * (6 + Math.random() * 5),
          vy: 3 + Math.random() * 3,
          life: 0,
          max: 55 + Math.random() * 30,
        })
        nextShooter = t + 2200 + Math.random() * 4200
      }
      shooters = shooters.filter((s) => s.life < s.max)
      for (const s of shooters) {
        s.x += s.vx
        s.y += s.vy
        s.life++
        const fade = Math.sin((s.life / s.max) * Math.PI)
        const tx = s.x - s.vx * 12
        const ty = s.y - s.vy * 12
        const lg = ctx.createLinearGradient(s.x, s.y, tx, ty)
        lg.addColorStop(0, `rgba(255,240,246,${fade})`)
        lg.addColorStop(1, 'rgba(243,173,201,0)')
        ctx.strokeStyle = lg
        ctx.lineWidth = 1.8
        ctx.beginPath()
        ctx.moveTo(s.x, s.y)
        ctx.lineTo(tx, ty)
        ctx.stroke()
        ctx.globalAlpha = fade
        ctx.drawImage(sprite, s.x - 7, s.y - 7, 14, 14)
        ctx.globalAlpha = 1
      }
    }
  }

  const loop = (t) => {
    if (!document.hidden) draw(t)
    raf = requestAnimationFrame(loop)
  }
  const onMove = (e) => {
    tmx = e.clientX / w - 0.5
    tmy = e.clientY / h - 0.5
  }

  resize()
  raf = requestAnimationFrame(loop)
  window.addEventListener('resize', resize)
  if (!reduce) window.addEventListener('mousemove', onMove, { passive: true })
  return () => {
    cancelAnimationFrame(raf)
    window.removeEventListener('resize', resize)
    window.removeEventListener('mousemove', onMove)
  }
}
