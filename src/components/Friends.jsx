import { motion } from 'framer-motion'
import Scallop from './Scallop'
import Deck from './Deck'
import { photo } from '../data'

export default function Friends() {
  return (
    <section className="relative bg-cream px-[4vw] pb-28 pt-24 text-brio md:pb-40 md:pt-36">
      <motion.h2 initial={{ y: 50, opacity: 0 }} whileInView={{ y: 0, opacity: 1 }} viewport={{ once: true, margin: '-10%' }} transition={{ duration: 0.8, ease: [0.2, 0.8, 0.2, 1] }}
        className="cond text-[clamp(44px,9vw,150px)]" style={{ transform: 'rotate(-2deg)', transformOrigin: 'left' }}>A gang<br />of friends.</motion.h2>
      <p className="script mt-2 text-[clamp(26px,4.4vw,64px)] leading-tight text-wine md:text-right" style={{ transform: 'rotate(-3deg)' }}>a little of everything, a lot of good</p>
      <figure className="mx-auto mt-12 max-w-[1200px] md:mt-16">
        <img src={photo('campfire')} alt="Dozens of friends gathered around a fire under string lights at night" loading="lazy" className="aspect-[4/3] w-full object-cover object-[50%_65%] md:aspect-[21/9]" />
      </figure>
      <div className="mt-16 md:mt-24"><Deck /></div>
      <Scallop color="#EEE9DD" />
    </section>
  )
}
