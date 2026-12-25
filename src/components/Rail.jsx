import { useRef } from 'react'
import { CARDS, img, photo } from '../data'
import { useScrub } from '../lib/scrub'

export default function Rail() {
  const ref = useRef(); const track = useRef(); const ghost = useRef()
  useScrub(ref, (p) => {
    const t = track.current; if (!t) return
    const max = Math.max(0, t.scrollWidth - window.innerWidth)
    t.style.transform = `translate3d(${-p * max}px,0,0)`
    if (ghost.current) ghost.current.style.transform = `translate3d(${-p * max * 0.35}px,-50%,0)`
  })
  return (
    <section ref={ref} id="delicious" className="relative bg-cream" style={{ height: `${CARDS.length * 26}vh` }}>
      <div className="sticky top-0 h-[100svh] overflow-hidden">
        <div ref={ghost} aria-hidden className="cond pointer-events-none absolute left-[6vw] top-1/2 whitespace-nowrap text-[clamp(200px,42vw,720px)] text-brio/[0.07]">Delicious</div>
        <h2 className="cond absolute left-[4vw] top-[16vh] z-10 text-[clamp(44px,8.4vw,132px)] text-brio" style={{ transform: 'rotate(-2deg)', transformOrigin: 'left' }}>Much<br className="md:hidden" /> delicious.</h2>
        <div ref={track} className="absolute left-0 top-[58%] flex -translate-y-1/2 gap-[3.5vw] px-[6vw] will-change-transform md:top-[60%]">
          {CARDS.map((c, i) => (
            <figure key={c.id} className="relative shrink-0" style={{ width: 'min(72vw, 40vh, 380px)', transform: `rotate(${i % 2 ? 3.5 : -3.5}deg) translateY(${i % 2 ? '4vh' : '-2vh'})` }}>
              <div className="relative aspect-[4/5] overflow-hidden" style={{ background: c.tile }}>
                <span className="wide absolute left-3 top-3 z-10 grid h-9 w-9 place-items-center rounded-full bg-cream text-sm text-ink">{String(i + 1).padStart(2, '0')}</span>
                {c.photo ? <><img src={photo(c.photo)} alt={c.name} loading="lazy" className="absolute inset-0 h-full w-full object-cover" /><div aria-hidden className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/65 to-transparent" /></> : <img src={img(c.id)} alt="" loading="lazy" className="absolute left-1/2 top-[44%] w-[118%] max-w-none -translate-x-1/2 -translate-y-1/2" />}
                <figcaption className="cond absolute inset-x-0 bottom-0 z-10 px-4 pb-3 text-[clamp(28px,3.2vw,44px)] text-cream">{c.name}</figcaption>
              </div>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
