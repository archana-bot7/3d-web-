import { useEffect, useState } from 'react'

export const TZ = 'Asia/Kathmandu'
const H = (h, m = 0) => h * 60 + m
// 0 = Sunday … 6 = Saturday. Minutes since midnight, [open, close]
export const HOURS = {
  0: [[H(12), H(21)]],
  1: [],
  2: [[H(18, 30), H(22, 30)]],
  3: [[H(18, 30), H(22, 30)]],
  4: [[H(18, 30), H(22, 30)]],
  5: [[H(12), H(14, 30)], [H(18), H(23, 30)]],
  6: [[H(12), H(14, 30)], [H(18), H(23, 30)]],
}
export const DAY_NAMES = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']
export const fmt = (m) => `${String(Math.floor(m / 60) % 24).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`

const WD = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 }
function zurichNow() {
  const parts = new Intl.DateTimeFormat('en-GB', { timeZone: TZ, weekday: 'short', hour: '2-digit', minute: '2-digit', second: '2-digit', hourCycle: 'h23' }).formatToParts(new Date())
  const g = (t) => parts.find((p) => p.type === t).value
  return { day: WD[g('weekday')], min: +g('hour') * 60 + +g('minute'), sec: +g('second') }
}
export function getStatus() {
  const { day, min, sec } = zurichNow()
  const open = HOURS[day].find(([a, b]) => min >= a && min < b)
  if (open) return { open: true, day, short: `OPEN UNTIL ${fmt(open[1])}`, label: `Open now · until ${fmt(open[1])}` }
  for (let i = 0; i < 8; i++) {
    const d = (day + i) % 7
    for (const [a] of HOURS[d]) {
      if (i === 0 && a <= min) continue
      const secs = (i * 1440 + a - min) * 60 - sec
      const dn = i === 0 ? 'today' : i === 1 ? 'tomorrow' : DAY_NAMES[d]
      return { open: false, day, secs, short: `OPENS ${dn.toUpperCase()} AT ${fmt(a)}`, label: `Opens ${dn} at ${fmt(a)}` }
    }
  }
  return { open: false, day, secs: 0, short: 'CLOSED', label: 'Closed' }
}
export function useOpenStatus(tick = 1000) {
  const [s, setS] = useState(getStatus)
  useEffect(() => { const id = setInterval(() => setS(getStatus()), tick); return () => clearInterval(id) }, [tick])
  return s
}
export function slotsFor(dateStr) {
  if (!dateStr) return []
  const day = new Date(dateStr + 'T12:00:00').getDay()
  const out = []
  for (const [a, b] of HOURS[day]) for (let t = a; t <= b - 60 && t < 1440; t += 30) out.push(fmt(t))
  return out
}
export function isFull(dateStr, slot) {
  let h = 0; const s = dateStr + slot
  for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0
  return h % 7 === 0
}
