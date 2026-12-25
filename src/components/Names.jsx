import { NAMES } from '../data'
import Scallop from './Scallop'

function Wave({ text }) { return <span className="wave inline-block">{[...text].map((ch, i) => <span key={i} style={{ animationDelay: `${i * 0.09}s`, whiteSpace: 'pre' }}>{ch}</span>)}</span> }
function Row({ names, bright, rev, d }) {
  const unit = names.map((n, i) => <span key={i} className="mx-[0.3em] inline-flex items-center"><Wave text={n} /></span>)
  return (
    <div className="overflow-hidden whitespace-nowrap py-1">
      <div className={`flex w-max ${rev ? 'marqR' : 'marq'} cond text-[clamp(60px,11vw,170px)]`} style={{ '--d': d, color: bright ? '#EEE9DD' : 'rgba(238,233,221,.28)' }}>
        <div className="flex shrink-0">{unit}</div><div className="flex shrink-0" aria-hidden>{unit}</div>
      </div>
    </div>
  )
}
export default function Names() {
  return (
    <section className="relative overflow-x-clip bg-brio pb-24 pt-24 md:pb-32 md:pt-32" aria-label="Names of what we cook">
      <div style={{ transform: 'rotate(-3.5deg) scale(1.05)' }}>
        {NAMES.map((r, i) => <Row key={i} names={r} bright={i % 2 === 0} rev={i % 2 === 1} d={`${40 + i * 6}s`} />)}
      </div>
      <div className="relative mt-14 px-[4vw] md:mt-20">
        <div className="cond text-[clamp(60px,14vw,230px)] text-sun" style={{ transform: 'rotate(-3deg)', transformOrigin: 'left' }}>Come and try!</div>
        <p className="wide mt-3 max-w-[30ch] text-xs uppercase leading-snug text-cream md:absolute md:bottom-6 md:right-[5vw] md:mt-0 md:text-right md:text-sm">(No, really. Come hungry, leave with a story.)</p>
      </div>
      <Scallop color="#B01236" />
    </section>
  )
}
