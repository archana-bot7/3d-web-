import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Menu as MenuIcon, X, ArrowUpRight } from 'lucide-react'
import { NAV } from '../data'
import { useOpenStatus } from '../lib/hours'
import { scrollToId, lockScroll } from '../lib/motion'

export default function Nav() {
  const [active, setActive] = useState('')
  const [open, setOpen] = useState(false)
  const st = useOpenStatus(30000)
  useEffect(() => {
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id)), { rootMargin: '-45% 0px -50% 0px' })
    NAV.forEach(([, id]) => { const el = document.getElementById(id); el && io.observe(el) })
    const top = document.getElementById('top'); top && io.observe(top)
    return () => io.disconnect()
  }, [])
  useEffect(() => { lockScroll(open) }, [open])
  const go = (id) => { setOpen(false); setTimeout(() => scrollToId('#' + id), open ? 350 : 0) }
  const pill = 'wide rounded-full px-4 py-2 text-[11px] uppercase tracking-wide ring-2 ring-wine/80 md:px-5 md:text-xs'
  return (
    <>
      <header className="pointer-events-none fixed inset-x-0 top-0 z-50 px-[3vw] pt-4">
        <div className="flex items-start justify-between gap-2">
          <button onClick={() => go('top')} className={`pointer-events-auto bg-cream text-brio ${pill} !px-5 text-sm md:text-base`} aria-label="QUBIT, back to top">QUBIT</button>
          <div className="flex items-center gap-2">
            <span className={`pointer-events-auto hidden bg-sun text-ink sm:inline-block ${pill}`}>{st.short}</span>
            <button onClick={() => go('reserve')} className={`pointer-events-auto inline-flex items-center gap-1 bg-wine text-cream ${pill}`}>Reserve <ArrowUpRight size={14} strokeWidth={3} /></button>
            <button onClick={() => setOpen(true)} aria-label="Open menu" className={`pointer-events-auto bg-cream text-brio md:hidden ${pill} !px-3`}><MenuIcon size={16} strokeWidth={3} /></button>
          </div>
        </div>
        <nav className="pointer-events-auto mx-auto mt-3 hidden w-fit items-center gap-1 rounded-full bg-wine/90 px-2 py-1.5 backdrop-blur md:flex" aria-label="Primary">
          {NAV.map(([label, id]) => (
            <button key={id} onClick={() => go(id)} className={`wide rounded-full px-4 py-1.5 text-[11px] uppercase tracking-wide transition-colors ${active === id ? 'bg-sun text-ink' : 'text-cream hover:text-sun'}`}>{label}</button>
          ))}
        </nav>
      </header>
      <AnimatePresence>
        {open && (
          <motion.div className="fixed inset-0 z-[60] flex flex-col justify-between bg-wine px-[6vw] py-6" initial={{ clipPath: 'circle(0% at 90% 4%)' }} animate={{ clipPath: 'circle(150% at 90% 4%)' }} exit={{ clipPath: 'circle(0% at 90% 4%)' }} transition={{ duration: 0.6, ease: [0.7, 0, 0.2, 1] }}>
            <button onClick={() => setOpen(false)} aria-label="Close menu" className="wide ml-auto grid h-11 w-11 place-items-center rounded-full bg-cream text-brio"><X size={20} strokeWidth={3} /></button>
            <ul className="space-y-1">
              {NAV.map(([label, id], i) => (
                <motion.li key={id} initial={{ y: 40, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.25 + i * 0.06 }}>
                  <button onClick={() => go(id)} className="cond text-[clamp(52px,16vw,96px)] text-cream active:text-sun" style={{ transform: `rotate(${i % 2 ? 2 : -2}deg)`, transformOrigin: 'left' }}>{label}</button>
                </motion.li>
              ))}
            </ul>
            <p className="wide text-xs uppercase tracking-wide text-sun">{st.label}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
