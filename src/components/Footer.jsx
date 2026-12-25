import { useEffect, useRef } from 'react'
import { img, INFO } from '../data'
import { caps } from '../lib/caps'

const mk = (d) => (p) => <svg viewBox="0 0 24 24" width={p.size} height={p.size} fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d={d} /></svg>
const Instagram = ({ size }) => <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="1" fill="currentColor" /></svg>
const Facebook = mk('M14 8h3V4h-3a4 4 0 0 0-4 4v3H7v4h3v6h4v-6h3l1-4h-4V8z')
const Music2 = mk('M10 18V5l10-2v13M10 18a3 3 0 1 1-3-3M20 16a3 3 0 1 1-3-3')
const IDS = ['classico', 'burrata', 'suisse', 'vasco', 'bretonne', 'forestiere', 'brava', 'dolce', 'classico', 'vasco', 'suisse', 'burrata']

function Physics() {
  const cv = useRef(); const wrap = useRef()
  useEffect(() => {
    const c = cv.current, ctx = c.getContext('2d')
    let W = 0, H = 0, raf = 0, last = 0, started = false, visible = false
    const imgs = IDS.map((id) => { const i = new Image(); i.src = img(id); return i })
    const ptr = { x: -999, y: -999 }
    let bodies = []
    const size = () => {
      const r = wrap.current.getBoundingClientRect(); const dpr = Math.min(2, window.devicePixelRatio || 1)
      W = r.width; H = r.height; c.width = W * dpr; c.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }
    const spawn = () => {
      const R = Math.max(30, Math.min(58, W * 0.05))
      bodies = IDS.map((_, i) => ({ x: R + Math.random() * (W - 2 * R), y: -R - i * 90 - Math.random() * 60, vx: (Math.random() - 0.5) * 200, vy: 0, a: Math.random() * 6, va: (Math.random() - 0.5) * 3, r: R * (0.85 + Math.random() * 0.3), i }))
    }
    const step = (dt) => {
      const G = 2200, E = 0.5
      for (const b of bodies) {
        b.vy += G * dt; b.x += b.vx * dt; b.y += b.vy * dt; b.a += b.va * dt
        const dx = b.x - ptr.x, dy = b.y - ptr.y, d = Math.hypot(dx, dy), range = b.r + 70
        if (d < range && d > 0.1) { const f = (1 - d / range) * 2600 * dt; b.vx += (dx / d) * f; b.vy += (dy / d) * f - f * 0.25; b.va += (dx / d) * f * 0.01 }
        if (b.y + b.r * 0.62 > H) { b.y = H - b.r * 0.62; b.vy *= -E; b.vx *= 0.92; b.va = b.vx * 0.012; if (Math.abs(b.vy) < 40) b.vy = 0 }
        if (b.x - b.r * 0.8 < 0) { b.x = b.r * 0.8; b.vx *= -E } else if (b.x + b.r * 0.8 > W) { b.x = W - b.r * 0.8; b.vx *= -E }
      }
      for (let i = 0; i < bodies.length; i++) for (let j = i + 1; j < bodies.length; j++) {
        const a = bodies[i], b = bodies[j], dx = b.x - a.x, dy = b.y - a.y, d = Math.hypot(dx, dy) || 1, min = (a.r + b.r) * 0.62
        if (d < min) { const nx = dx / d, ny = dy / d, p = (min - d) / 2; a.x -= nx * p; a.y -= ny * p; b.x += nx * p; b.y += ny * p; const rv = (b.vx - a.vx) * nx + (b.vy - a.vy) * ny; if (rv < 0) { const j2 = -(1 + E) * rv / 2; a.vx -= j2 * nx; a.vy -= j2 * ny; b.vx += j2 * nx; b.vy += j2 * ny } }
      }
    }
    const draw = () => {
      ctx.clearRect(0, 0, W, H)
      for (const b of bodies) { const im = imgs[b.i]; if (!im.complete) continue; const s = b.r * 2.7; ctx.save(); ctx.translate(b.x, b.y); ctx.rotate(b.a * 0.25); ctx.drawImage(im, -s / 2, -s / 2 - b.r * 0.15, s, s); ctx.restore() }
    }
    const loop = (t) => { raf = requestAnimationFrame(loop); if (!visible) { last = t; return } const dt = Math.min(0.033, (t - last) / 1000 || 0.016); last = t; step(dt); draw() }
    size(); spawn()
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible && !started) { started = true; spawn() } }, { threshold: 0.2 }); io.observe(wrap.current)
    const mv = (e) => { const r = c.getBoundingClientRect(); ptr.x = e.clientX - r.left; ptr.y = e.clientY - r.top }
    const lv = () => { ptr.x = ptr.y = -999 }
    c.addEventListener('pointermove', mv); c.addEventListener('pointerleave', lv)
    const rs = () => { size(); bodies.forEach((b) => { b.x = Math.min(b.x, W - b.r) }) }
    window.addEventListener('resize', rs)
    if (caps.reduced) { visible = true; step(0.5); for (let k = 0; k < 120; k++) step(0.016); draw(); cancelAnimationFrame(raf); visible = false } else raf = requestAnimationFrame(loop)
    return () => { cancelAnimationFrame(raf); io.disconnect(); window.removeEventListener('resize', rs) }
  }, [])
  return <div ref={wrap} className="absolute inset-x-0 bottom-0 h-[34vh] min-h-[220px]"><canvas ref={cv} className="h-full w-full" style={{ touchAction: 'pan-y' }} aria-hidden /></div>
}

export default function Footer() {
  const soc = [[Instagram, 'Instagram', INFO.insta], [Music2, 'TikTok', INFO.tiktok], [Facebook, 'Facebook', INFO.facebook]]
  return (
    <footer className="relative min-h-[100svh] overflow-hidden bg-brio px-[4vw] pt-24">
      <div className="flex flex-wrap items-start justify-between gap-6">
        <a href={INFO.insta} target="_blank" rel="noreferrer" className="wide inline-block bg-cream px-5 py-3 text-brio" style={{ transform: 'rotate(-3deg)' }}><span className="block text-[10px] uppercase tracking-wide text-ink/60">Follow the crumbs</span><span className="cond text-3xl">@qubit.zurich ↗</span></a>
        <ul className="flex gap-3">{soc.map(([I, n, h]) => <li key={n}><a href={h} target="_blank" rel="noreferrer" aria-label={n} className="grid h-12 w-12 place-items-center rounded-full text-cream ring-2 ring-cream transition-colors hover:bg-sun hover:text-ink hover:ring-sun"><I size={20} strokeWidth={2.4} /></a></li>)}</ul>
      </div>
      <div className="cond mt-10 text-center text-[clamp(70px,19.5vw,340px)] text-cream chunk" style={{ transform: 'rotate(-2.5deg)' }}>Let's gooo!</div>
      <p className="script mt-2 text-center text-2xl text-sun md:text-4xl" style={{ transform: 'rotate(2deg)' }}>psst… touch the bites.</p>
      <Physics />
      <div className="wide absolute inset-x-0 bottom-3 z-10 flex flex-wrap justify-between gap-2 px-[4vw] text-[10px] uppercase tracking-wide text-cream/80">
        <span>© QUBIT Kitchen &amp; Bar · {INFO.address.join(', ')}</span>
        <span>Demo concept · all names, menus and prices are fictional</span>
      </div>
    </footer>
  )
}
