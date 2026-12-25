import { useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Minus, Plus, Check, Copy, CalendarPlus } from 'lucide-react'
import { slotsFor, isFull, DAY_NAMES } from '../lib/hours'
import { INFO } from '../data'
import Scallop from './Scallop'

const iso = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
const field = 'wide w-full border-b-[3px] border-cream/60 bg-transparent px-0 py-3 text-lg text-cream placeholder:text-cream/40 focus:border-sun focus:outline-none'
const lab = 'wide mb-1 block text-[11px] uppercase tracking-wide text-sun'

export default function Reserve() {
  const today = useMemo(() => iso(new Date()), [])
  const [f, setF] = useState({ name: '', email: '', phone: '', date: '', guests: 2, slot: '', notes: '' })
  const [err, setErr] = useState({}); const [done, setDone] = useState(null); const [copied, setCopied] = useState(false)
  const slots = slotsFor(f.date)
  const set = (k, v) => { setF((s) => ({ ...s, [k]: v, ...(k === 'date' ? { slot: '' } : {}) })); setErr((e) => ({ ...e, [k]: '' })) }
  const submit = (e) => {
    e.preventDefault()
    const x = {}
    if (f.name.trim().length < 2) x.name = 'Tell us your name.'
    if (!/^\S+@\S+\.\S+$/.test(f.email)) x.email = 'That email looks off.'
    if (!f.date) x.date = 'Pick a day.'
    else if (!slots.length) x.date = 'We are closed that day. Try another.'
    if (f.date && slots.length && !f.slot) x.slot = 'Choose a time.'
    setErr(x); if (Object.keys(x).length) return
    setDone({ ...f, ref: 'QB-' + Math.random().toString(36).slice(2, 7).toUpperCase() })
  }
  const dayName = (d) => DAY_NAMES[new Date(d + 'T12:00:00').getDay()]
  const summary = done && `QUBIT · ${dayName(done.date)} ${done.date} · ${done.slot} · table for ${done.guests} · ref ${done.ref} · ${INFO.address.join(', ')}`
  const copy = async () => { try { await navigator.clipboard.writeText(summary); setCopied(true); setTimeout(() => setCopied(false), 2000) } catch { /* ignore */ } }
  const ics = () => {
    const d = done.date.replace(/-/g, ''), t = done.slot.replace(':', '') + '00', h = +done.slot.slice(0, 2), e = String((h + 2) % 24).padStart(2, '0') + done.slot.slice(3) + '00'
    const body = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//QUBIT//EN', 'BEGIN:VEVENT', `UID:${done.ref}@qubit.example`, `DTSTART:${d}T${t}`, `DTEND:${d}T${e}`, `SUMMARY:Table at QUBIT (${done.guests})`, `LOCATION:${INFO.address.join(' ')}`, 'END:VEVENT', 'END:VCALENDAR'].join('\r\n')
    const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([body], { type: 'text/calendar' })); a.download = `qubit-${done.ref}.ics`; a.click()
  }
  return (
    <section id="reserve" className="relative overflow-x-clip bg-brio px-[4vw] pb-28 pt-24 md:pb-40 md:pt-32">
      <div className="mx-auto grid max-w-[1200px] gap-12 md:grid-cols-[0.9fr_1.1fr]">
        <div>
          <h2 className="cond text-[clamp(60px,11vw,170px)] text-cream" style={{ transform: 'rotate(-3deg)', transformOrigin: 'left' }}>Grab<br />a table.</h2>
          <p className="wide mt-6 max-w-[30ch] text-sm uppercase leading-snug text-cream">Walk-ins are always welcome at the bar. Tables for 2–8 can be booked here. Bigger gang? <a className="text-sun underline decoration-2 underline-offset-4" href={`tel:${INFO.tel}`}>Call us.</a></p>
          <p className="script mt-6 text-3xl text-sun" style={{ transform: 'rotate(-4deg)' }}>see you soon!</p>
        </div>
        <div className="bg-cream p-6 text-ink md:p-10" style={{ transform: 'rotate(1.2deg)' }}>
          <AnimatePresence mode="wait">
            {done ? (
              <motion.div key="ok" initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="text-center" role="status">
                <div className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-lagoon text-cream"><Check size={32} strokeWidth={4} /></div>
                <h3 className="cond mt-4 text-6xl text-brio">You're in, {done.name.split(' ')[0]}!</h3>
                <p className="wide mt-3 text-sm uppercase leading-snug">{dayName(done.date)} {done.date} · {done.slot} · {done.guests} {done.guests > 1 ? 'people' : 'person'}</p>
                <p className="cond mt-2 text-3xl text-wine">Ref {done.ref}</p>
                <p className="mt-2 text-xs text-ink/60">Demo only: no real booking was made.</p>
                <div className="mt-6 flex flex-wrap justify-center gap-3">
                  <button onClick={ics} className="wide inline-flex items-center gap-2 rounded-full bg-brio px-5 py-3 text-xs uppercase tracking-wide text-cream"><CalendarPlus size={16} />Add to calendar</button>
                  <button onClick={copy} className="wide inline-flex items-center gap-2 rounded-full px-5 py-3 text-xs uppercase tracking-wide text-brio ring-2 ring-brio"><Copy size={16} />{copied ? 'Copied!' : 'Copy details'}</button>
                  <button onClick={() => { setDone(null); setF({ name: '', email: '', phone: '', date: '', guests: 2, slot: '', notes: '' }) }} className="wide rounded-full px-5 py-3 text-xs uppercase tracking-wide underline underline-offset-4">New booking</button>
                </div>
              </motion.div>
            ) : (
              <motion.form key="form" noValidate onSubmit={submit} exit={{ opacity: 0 }} className="grid gap-5 bg-brio p-6 md:grid-cols-2 md:p-8" style={{ margin: '-0.5rem' }}>
                <div className="md:col-span-1"><label className={lab} htmlFor="n">Name</label><input id="n" className={field} value={f.name} onChange={(e) => set('name', e.target.value)} placeholder="Your name" autoComplete="name" />{err.name && <p className="mt-1 text-xs font-bold text-sun" role="alert">{err.name}</p>}</div>
                <div><label className={lab} htmlFor="e">Email</label><input id="e" type="email" className={field} value={f.email} onChange={(e) => set('email', e.target.value)} placeholder="you@email.com" autoComplete="email" />{err.email && <p className="mt-1 text-xs font-bold text-sun" role="alert">{err.email}</p>}</div>
                <div><label className={lab} htmlFor="d">Date</label><input id="d" type="date" min={today} className={`${field} [color-scheme:dark]`} value={f.date} onChange={(e) => set('date', e.target.value)} />{err.date && <p className="mt-1 text-xs font-bold text-sun" role="alert">{err.date}</p>}</div>
                <div><span className={lab}>Guests</span>
                  <div className="flex items-center gap-4 py-2 text-cream">
                    <button type="button" aria-label="Fewer guests" onClick={() => set('guests', Math.max(1, f.guests - 1))} className="grid h-10 w-10 place-items-center rounded-full ring-2 ring-cream hover:bg-cream hover:text-brio"><Minus size={16} strokeWidth={3} /></button>
                    <span className="cond w-10 text-center text-5xl" aria-live="polite">{f.guests}</span>
                    <button type="button" aria-label="More guests" onClick={() => set('guests', Math.min(8, f.guests + 1))} className="grid h-10 w-10 place-items-center rounded-full ring-2 ring-cream hover:bg-cream hover:text-brio"><Plus size={16} strokeWidth={3} /></button>
                  </div>
                </div>
                <div className="md:col-span-2"><span className={lab}>Time</span>
                  {f.date && slots.length ? <div className="flex flex-wrap gap-2">{slots.map((s) => { const full = isFull(f.date, s); return <button type="button" key={s} disabled={full} aria-pressed={f.slot === s} onClick={() => set('slot', s)} className={`wide rounded-full px-4 py-2 text-sm ring-2 transition-colors ${full ? 'cursor-not-allowed text-cream/35 line-through ring-cream/25' : f.slot === s ? 'bg-sun text-ink ring-sun' : 'text-cream ring-cream hover:bg-cream/15'}`}>{s}{full && <span className="sr-only"> fully booked</span>}</button> })}</div>
                    : <p className="wide text-sm text-cream/60">{f.date ? 'Closed that day.' : 'Pick a date to see times.'}</p>}
                  {err.slot && <p className="mt-2 text-xs font-bold text-sun" role="alert">{err.slot}</p>}
                </div>
                <div className="md:col-span-2"><label className={lab} htmlFor="no">Anything we should know? <span className="text-cream/50">(optional)</span></label><input id="no" className={field} value={f.notes} onChange={(e) => set('notes', e.target.value)} placeholder="Allergies, birthdays, high chairs…" /></div>
                <button type="submit" className="cond md:col-span-2 rounded-full bg-sun py-4 text-4xl text-ink transition-transform hover:scale-[1.02] active:scale-95">Book it!</button>
              </motion.form>
            )}
          </AnimatePresence>
        </div>
      </div>
      <Scallop color="#B01236" />
    </section>
  )
}
