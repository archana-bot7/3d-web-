import { lazy, Suspense, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { caps } from '../lib/caps'
import { useOpenStatus } from '../lib/hours'
import { useInView } from '../lib/scrub'
import { img } from '../data'

const Scene = lazy(() => import('./HeroScene'))
const LETTERS = [['Q', -6, 0.02], ['U', 5, -0.05], ['B', -4, 0.04], ['I', 7, -0.03], ['T', -5, 0.03]]

function Badge() {
  const t = 'QUBIT · KITCHEN & BAR · BHAKTAPUR · '
  return (
    <div className="absolute right-[3vw] top-[34%] z-20 hidden h-[17vw] max-h-[210px] min-h-[120px] w-[17vw] max-w-[210px] min-w-[120px] md:block">
      <svg viewBox="0 0 200 200" className="spin-slow h-full w-full">
        <defs><path id="circ" d="M100,100 m-80,0 a80,80 0 1,1 160,0 a80,80 0 1,1 -160,0" /></defs>
        <circle cx="100" cy="100" r="98" fill="#FFB81C" />
        <text className="wide" fontSize="17.5" fill="#B01236" letterSpacing="2.4"><textPath href="#circ" textLength="495" lengthAdjust="spacing">{t}</textPath></text>
      </svg>
      <div className="absolute inset-0 grid place-items-center"><span className="script text-[3.4vw] leading-none text-brio" style={{ fontSize: 'clamp(26px,3.4vw,44px)', transform: 'rotate(-8deg)' }}>hi!</span></div>
    </div>
  )
}

export default function Hero() {
  const ref = useRef(); const sc = useRef(0)
  const [active, setActive] = useState(true)
  const [ready, setReady] = useState(false)
  const st = useOpenStatus(30000)
  useInView(ref, setActive, '200px')
  // scroll "explode" amount for the 3D scene
  if (typeof window !== 'undefined' && !Hero._b) {
    Hero._b = true
    window.addEventListener('scroll', () => { sc.current = Math.min(1, window.scrollY / (window.innerHeight * 0.9)) }, { passive: true })
  }
  const showFallback = !caps.webgl || !ready
  return (
    <section ref={ref} id="top" className="relative h-[100svh] min-h-[640px] w-full overflow-hidden bg-brio">
      {/* ghost brush pattern */}
      <div aria-hidden className="script pointer-events-none absolute inset-[-10%] z-0 select-none text-cream/[0.07]" style={{ transform: 'rotate(-9deg)', fontSize: 'clamp(70px,11vw,170px)', lineHeight: 1.05, whiteSpace: 'nowrap' }}>
        {Array.from({ length: 7 }).map((_, i) => <div key={i} style={{ marginLeft: `${(i % 2) * -12}vw` }}>a little of everything, a lot of good · a little of everything, a lot of good · a little</div>)}
      </div>

      {/* wordmark */}
      <h1 aria-label="QUBIT — continental kitchen and bar, Bhaktapur, Nepal" className="wide chunk absolute inset-x-0 top-[40%] z-10 flex -translate-y-1/2 justify-center text-cream select-none" style={{ fontSize: 'min(22vw, 50vh)', lineHeight: 0.8 }}>
        {LETTERS.map(([l, r, y], i) => (
          <motion.span key={l} aria-hidden className="inline-block" initial={{ y: '-120%', rotate: r * 3, opacity: 0 }} animate={{ y: `${y * 100}%`, rotate: r, opacity: 1 }}
            transition={{ type: 'spring', stiffness: 120, damping: 11, delay: 0.15 + i * 0.1 }} style={{ margin: '0 -0.015em' }}>{l}</motion.span>
        ))}
      </h1>

      {/* 3D */}
      {showFallback && <img src={img('basque')} alt="" className="floaty absolute left-1/2 top-[40%] z-20 w-[min(70vw,520px)] -translate-x-1/2 -translate-y-1/2" />}
      {caps.webgl && (
        <div className="absolute inset-0 z-20 transition-opacity duration-1000" style={{ opacity: ready ? 1 : 0, touchAction: 'pan-y' }}>
          <Suspense fallback={null}><Scene active={active} sc={sc} onReady={() => setTimeout(() => setReady(true), 250)} /></Suspense>
        </div>
      )}
      <Badge />

      {/* copy */}
      <div className="absolute inset-x-0 bottom-0 z-30 flex items-end justify-between gap-6 px-[4vw] pb-8 md:pb-10">
        <p className="wide max-w-[19ch] text-[clamp(15px,1.9vw,30px)] uppercase leading-[1.08] text-cream md:max-w-[26ch]">Discover the new continental kitchen of Bhaktapur.</p>
        <div className="text-right">
          <div className="cond text-[clamp(38px,7vw,110px)] text-sun" style={{ transform: 'rotate(-3deg)', transformOrigin: 'right bottom' }}>See you soon!</div>
          <div className="wide mt-2 text-[clamp(10px,1.05vw,15px)] uppercase tracking-wide text-cream">{st.short}</div>
        </div>
      </div>
    </section>
  )
}
