import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { MENU, photo } from '../data'

const price = (p) => (Number.isInteger(p) ? `${p}.–` : p.toFixed(2))
const Veg = () => <span className="wide ml-2 inline-block -translate-y-1 rounded-full bg-lagoon px-2 py-0.5 text-[10px] tracking-wide text-cream" title="Vegetarian">V</span>

export default function Carte() {
  const tabs = Object.keys(MENU); const [tab, setTab] = useState(tabs[0]); const m = MENU[tab]
  return (
    <section id="carte" className="relative bg-cream px-[4vw] pb-24 pt-16 text-ink md:pb-32">
      <div className="mx-auto max-w-[1200px]">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <h2 className="cond text-[clamp(52px,10vw,150px)] text-brio" style={{ transform: 'rotate(-2deg)', transformOrigin: 'left' }}>More menu.</h2>
          <div role="tablist" aria-label="Menu sections" className="flex flex-wrap gap-2">
            {tabs.map((t) => <button key={t} role="tab" aria-selected={tab === t} onClick={() => setTab(t)} className={`wide rounded-full px-5 py-2 text-xs uppercase tracking-wide ring-2 ring-brio transition-colors ${tab === t ? 'bg-brio text-cream' : 'text-brio hover:bg-sun/60'}`}>{t}</button>)}
          </div>
        </div>
        <AnimatePresence mode="wait">
          <motion.div key={tab} role="tabpanel" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} transition={{ duration: 0.35 }}>
            <ul className="mt-10 grid grid-cols-2 gap-x-4 gap-y-9 md:grid-cols-3 md:gap-x-8">
              {m.photos.map(([id, n, d, p, v], i) => (
                <li key={id} style={{ transform: `rotate(${[-1.6, 1.2, -0.8, 1.6, -1.2, 0.9][i % 6]}deg)` }}>
                  <div className="relative aspect-[4/5] overflow-hidden bg-brio/10">
                    <img src={photo(id)} alt={`${n}: ${d}`} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 hover:scale-105" />
                    <span className="cond absolute right-2 top-2 grid h-14 w-14 -rotate-6 place-items-center rounded-full bg-sun text-2xl text-ink md:h-16 md:w-16 md:text-3xl">{price(p)}</span>
                  </div>
                  <h3 className="cond mt-3 text-[clamp(22px,2.6vw,36px)] text-brio">{n}{v && <Veg />}</h3>
                  <p className="wide mt-1 text-[10px] uppercase leading-snug tracking-wide text-ink/70 md:text-[11px]">{d}</p>
                </li>
              ))}
            </ul>
            <p className="script mt-12 text-3xl text-wine" style={{ transform: 'rotate(-2deg)' }}>and the little ones…</p>
            <ul className="mt-4 grid gap-x-14 gap-y-5 md:grid-cols-2">
              {m.list.map(([n, d, p, v]) => (
                <li key={n} className="flex items-baseline gap-3 border-b-2 border-dotted border-brio/30 pb-3">
                  <div className="min-w-0 flex-1"><h3 className="cond text-[clamp(24px,2.6vw,34px)] text-brio">{n}{v && <Veg />}</h3><p className="wide mt-1 text-[11px] uppercase tracking-wide text-ink/70">{d}</p></div>
                  <span className="cond shrink-0 text-3xl text-wine">{price(p)}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        </AnimatePresence>
        <p className="wide mt-8 text-[11px] uppercase tracking-wide text-ink/60">Prices in CHF · V vegetarian · tell us about allergies, we take them seriously · demo menu, fictional dishes</p>
      </div>
    </section>
  )
}
