import { useRef, useState } from 'react'
import { BITES, photo } from '../data'
import { useScrub } from '../lib/scrub'
import Scallop from './Scallop'

export default function Bites() {
  const ref = useRef(); const line = useRef(); const [idx, setIdx] = useState(0)
  useScrub(ref, (p) => { if (line.current) line.current.style.transform = `scaleY(${0.04 + p * 0.96})`; setIdx(Math.min(BITES.length - 1, Math.floor(p * BITES.length))) })
  const cur = BITES[idx]
  return (
    <section ref={ref} id="bites" className="relative bg-lagoon" style={{ height: `${BITES.length * 95 + 20}vh` }}>
      <div className="sticky top-0 h-[100svh] overflow-hidden">
        <div aria-hidden className="cond pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 text-center text-cream/[0.13] transition-all duration-700" style={{ fontSize: `min(30vw, ${250 / cur.name.split(' ').pop().length}vw)` }} key={cur.id}>{cur.name.split(' ').pop()}</div>
        <div className="relative z-10 grid h-full grid-rows-[auto_1fr] px-[4vw] pt-24 md:grid-cols-[1.1fr_1fr] md:grid-rows-1 md:pt-0">
          <div className="md:self-center">
            <h2 className="cond mb-5 text-[clamp(40px,7.4vw,118px)] text-cream md:mb-8" style={{ transform: 'rotate(-2deg)', transformOrigin: 'left' }}>A bite is<br />simple.</h2>
            <ol className="flex gap-5">
              <div className="relative hidden w-1 shrink-0 bg-cream/25 md:block"><div ref={line} className="absolute inset-0 origin-top bg-sun" style={{ transform: 'scaleY(.04)' }} /></div>
              <div className="space-y-0.5 md:space-y-1.5">
                {BITES.map((b, i) => (
                  <li key={b.id} className={`flex items-baseline gap-3 transition-all duration-500 ${i === idx ? 'translate-x-2 opacity-100' : 'opacity-40'}`}>
                    <span className="wide w-7 text-[11px] text-sun md:text-sm">0{i + 1}</span>
                    <span className="wide text-[clamp(18px,3.1vw,48px)] uppercase leading-[1.05] text-cream">{b.name}</span>
                  </li>
                ))}
              </div>
            </ol>
          </div>
          <div className="relative min-h-0">
            <div className="absolute inset-0 grid place-items-center">
              {BITES.map((b, i) => {
                const st = i === idx ? 'opacity-100 translate-x-0 translate-y-0 rotate-0 scale-100' : i < idx ? 'opacity-0 -translate-x-1/3 -translate-y-1/3 -rotate-[24deg] scale-75' : 'opacity-0 translate-x-1/3 translate-y-1/3 rotate-[24deg] scale-75'
                return <img key={b.id} src={photo(b.id)} alt={`${b.name}: ${b.desc}`} className={`absolute aspect-[4/5] w-[min(58vw,34vh)] border-[10px] border-cream object-cover shadow-[0_18px_40px_rgba(0,50,40,.35)] transition-all duration-[900ms] ease-[cubic-bezier(.2,.8,.2,1)] md:w-[min(34vw,50vh)] ${st}`} style={{ marginTop: '-4vh' }} />
              })}
            </div>
            <div className="absolute bottom-5 right-0 max-w-[260px] text-right md:bottom-10">
              <p key={cur.id} className="wide text-xs leading-snug text-cream md:text-sm">{cur.desc}</p>
              <p className="cond mt-2 text-3xl text-sun">CHF {cur.price}.–</p>
            </div>
          </div>
        </div>
      </div>
      <Scallop color="#2FA797" />
    </section>
  )
}
