import { HOURS, DAY_NAMES, fmt, useOpenStatus } from '../lib/hours'
import Scallop from './Scallop'
import { photo } from '../data'

const ORDER = [1, 2, 3, 4, 5, 6, 0]
const rangeText = (d) => HOURS[d].length ? HOURS[d].map(([a, b]) => `${fmt(a)}–${fmt(b)}`).join('  ·  ') : 'Closed'
export default function Hours() {
  const st = useOpenStatus(30000)
  return (
    <section id="hours" className="relative overflow-x-clip bg-sun px-[4vw] pb-28 pt-24 md:pb-36 md:pt-32">
      <div className="mx-auto grid max-w-[1200px] items-center gap-10 md:grid-cols-[1.2fr_0.8fr]">
        <div>
          <h2 className="cond text-[clamp(60px,11vw,170px)] text-brio" style={{ transform: 'rotate(-3deg)', transformOrigin: 'left' }}>Hours</h2>
          <p className="wide mt-3 inline-block rounded-full bg-brio px-4 py-2 text-xs uppercase tracking-wide text-cream"><span className={`mr-2 inline-block h-2.5 w-2.5 rounded-full ${st.open ? 'bg-lagoon' : 'bg-sun'}`} />{st.label}</p>
          <ul className="mt-8 divide-y-2 divide-brio/25">
            {ORDER.map((d) => (
              <li key={d} className={`flex items-baseline justify-between gap-4 py-2 ${d === st.day ? 'text-brio' : 'text-ink/85'}`}>
                <span className="cond text-[clamp(30px,4.2vw,58px)]">{DAY_NAMES[d]}{d === st.day && <span className="wide ml-3 align-middle text-[10px] tracking-wide">← today</span>}</span>
                <span className="cond text-right text-[clamp(24px,3.4vw,46px)]">{rangeText(d)}</span>
              </li>
            ))}
          </ul>
          <p className="wide mt-5 text-[11px] uppercase tracking-wide text-ink/70">Kitchen closes 30 min before. The bar stays open till the last glass.</p>
        </div>
        <figure className="relative justify-self-center bg-cream p-3 pb-12 shadow-[0_16px_34px_rgba(94,15,32,.35)] md:w-[min(34vw,400px)]" style={{ transform: 'rotate(3.5deg)', width: 'min(78vw,380px)' }}>
          <img src={photo('wine')} alt="Two glasses of white wine clinking by candlelight" loading="lazy" className="aspect-[3/4] w-full object-cover" />
          <figcaption className="script absolute inset-x-0 bottom-2 text-center text-3xl text-brio">cheers!</figcaption>
        </figure>
      </div>
      <Scallop color="#FFB81C" />
    </section>
  )
}
