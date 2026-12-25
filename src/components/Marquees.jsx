const Star = ({ c }) => <svg width="22" height="22" viewBox="0 0 24 24" className="mx-5 inline-block shrink-0 align-middle" fill={c}><path d="M12 0l2.6 8.4L24 12l-9.4 3.6L12 24l-2.6-8.4L0 12l9.4-3.6z" /></svg>
const Olive = () => <svg width="26" height="26" viewBox="0 0 24 24" className="mx-5 inline-block shrink-0 align-middle"><ellipse cx="12" cy="13" rx="8" ry="9" fill="#5E0F20" /><circle cx="12" cy="5" r="3" fill="#B01236" /></svg>
function Band({ items, bg, fg, rot, dir, d, icon }) {
  const row = (k) => <div key={k} className="flex shrink-0 items-center">{items.map((t, i) => <span key={i} className="flex items-center"><span className="cond text-[clamp(30px,4.6vw,64px)]" style={{ color: fg }}>{t}</span>{i % 2 ? <Olive /> : <Star c={icon} />}</span>)}</div>
  return (
    <div className="relative z-10 w-[112%] -translate-x-[5%] overflow-hidden py-3 md:py-4" style={{ background: bg, transform: `rotate(${rot}deg)`, marginLeft: '-6%' }}>
      <div className={`flex w-max ${dir ? 'marqR' : 'marq'}`} style={{ '--d': d }}>{row(0)}{row(1)}</div>
    </div>
  )
}
export default function Marquees() {
  return (
    <section aria-hidden className="relative -mt-6 overflow-hidden bg-brio py-10 md:py-16">
      <Band items={['Beer', 'Wine', 'Prosecco', 'Spritz', 'Vermouth', 'Negroni', 'Mojito']} bg="#FFB81C" fg="#2A0A10" icon="#B01236" rot={-2.4} d="38s" />
      <div className="-mt-3 md:-mt-4" />
      <Band items={['Much to share', 'One more and we go', 'A little of everything']} bg="#EEE9DD" fg="#B01236" icon="#FFB81C" rot={2.2} dir d="46s" />
    </section>
  )
}
