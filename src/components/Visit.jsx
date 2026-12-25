import { Navigation, Phone, Mail } from 'lucide-react'
import { INFO } from '../data'
import Scallop from './Scallop'

function Map() {
  const lab = (x, y, t, r = 0) => <text x={x} y={y} transform={`rotate(${r} ${x} ${y})`} className="cond" fontSize="21" fill="#5E0F20" letterSpacing="1">{t}</text>
  return (
    <svg viewBox="0 0 640 440" role="img" aria-label="Illustrated map: QUBIT sits in Bhaktapur, Nepal, near Durbar Square" className="w-full" style={{ transform: 'rotate(-1.2deg)' }}>
      <rect width="640" height="440" fill="#EEE9DD" />
      <path d="M0 360q120-40 220-10t200 20 220-30v100H0z" fill="#7CC8CF" opacity=".75" />
      <path d="M470 40q60 0 90 40t30 90q-70 20-120-10t-40-120z" fill="#2FA797" opacity=".45" />
      <g stroke="#FFFFFF" strokeLinecap="round" fill="none">
        <path d="M-10 250L650 190" strokeWidth="26" /><path d="M120 -10L170 450" strokeWidth="18" /><path d="M360 -10L330 450" strokeWidth="18" /><path d="M560 -10L520 450" strokeWidth="14" />
        <path d="M-10 120L650 100" strokeWidth="12" /><path d="M-10 330L650 300" strokeWidth="12" />
      </g>
      <path d="M-10 250L650 190" stroke="#FFB81C" strokeWidth="4" strokeDasharray="14 12" fill="none" />
      {lab(212, 238, 'MAIN ROAD', -5)}{lab(24, 100, 'DURBAR SQUARE')}{lab(402, 94, 'TAUMADHI')}{lab(24, 408, 'HANUMANTE RIVER')}{lab(520, 150, 'PARK')}
      {[[160, 62], [250, 150], [440, 150], [90, 300], [420, 320], [590, 260]].map(([x, y], i) => <rect key={i} x={x} y={y} width="44" height="30" fill="#EEE9DD" stroke="#B01236" strokeOpacity=".35" strokeWidth="3" transform={`rotate(${i * 3 - 6} ${x} ${y})`} />)}
      <g transform="translate(300,198)">
        <path d="M0 0q-30-34-30-62a30 30 0 0160 0q0 28-30 62z" fill="#B01236" stroke="#5E0F20" strokeWidth="4" /><circle cx="0" cy="-62" r="11" fill="#EEE9DD" />
        <g transform="translate(28,-100) rotate(8)"><path d="M0 0h118a6 6 0 016 6v30a6 6 0 01-6 6H34l-14 12-2-12H0z" fill="#FFB81C" stroke="#5E0F20" strokeWidth="4" /><text x="10" y="31" className="cond" fontSize="21" fill="#2A0A10">WE'RE HERE!</text></g>
      </g>
      <g fill="#5E0F20"><circle cx="150" cy="130" r="9" /><circle cx="430" cy="270" r="9" /></g>
    </svg>
  )
}
export default function Visit() {
  const btn = 'wide inline-flex items-center gap-2 rounded-full px-6 py-4 text-xs uppercase tracking-wide ring-2 transition-transform hover:scale-105'
  return (
    <section id="visit" className="relative overflow-x-clip bg-lagoon px-[4vw] pb-28 pt-24 md:pb-40 md:pt-32">
      <div className="mx-auto grid max-w-[1200px] items-center gap-10 md:grid-cols-[0.85fr_1.15fr]">
        <div>
          <h2 className="cond text-[clamp(56px,10vw,160px)] text-cream" style={{ transform: 'rotate(-3deg)', transformOrigin: 'left' }}>Contact<br />us.</h2>
          <address className="wide mt-6 text-lg not-italic uppercase leading-snug text-cream md:text-2xl">{INFO.address[0]}<br />{INFO.address[1]}</address>
          <div className="mt-7 flex flex-wrap gap-3">
            <a href={INFO.maps} target="_blank" rel="noreferrer" className={`${btn} bg-sun text-ink ring-sun`}><Navigation size={16} strokeWidth={3} />Directions</a>
            <a href={`tel:${INFO.tel}`} className={`${btn} text-cream ring-cream`}><Phone size={16} strokeWidth={3} />{INFO.phone}</a>
            <a href={`mailto:${INFO.email}`} className={`${btn} text-cream ring-cream`}><Mail size={16} strokeWidth={3} />Email</a>
          </div>
          <p className="wide mt-5 max-w-[34ch] text-[11px] uppercase leading-snug tracking-wide text-cream/90">A short walk from Bhaktapur Durbar Square. Bikes park by the door.</p>
        </div>
        <Map />
      </div>
      <Scallop color="#2FA797" />
    </section>
  )
}
