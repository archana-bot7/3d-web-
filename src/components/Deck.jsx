import { useState } from 'react'
import { motion } from 'framer-motion'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { PEOPLE, photo } from '../data'

const TILT = [-3, 4, -5, 3, -2]
// Flashcard-style stack: click, drag or use the arrows to flip the top card to the back.
export default function Deck() {
  const [order, setOrder] = useState(PEOPLE.map((_, i) => i))
  const next = () => setOrder((o) => [...o.slice(1), o[0]])
  const prev = () => setOrder((o) => [o[o.length - 1], ...o.slice(0, -1)])
  return (
    <div className="flex flex-col items-center">
      <div className="relative mx-auto aspect-[3/4] w-[min(78vw,360px)] md:w-[420px]" role="group" aria-label="Photos of our guests, click to flip">
        {PEOPLE.map(([id, cap], i) => {
          const pos = order.indexOf(i); const top = pos === 0
          return (
            <motion.figure key={id} className="absolute inset-0 bg-cream p-3 pb-12 shadow-[0_14px_30px_rgba(60,0,14,.28)] ring-2 ring-brio/20"
              style={{ zIndex: PEOPLE.length - pos, touchAction: 'pan-y', cursor: top ? 'grab' : 'default' }}
              animate={{ x: pos * 14 + (top ? 0 : 0), y: pos * 10, rotate: TILT[i] + pos * 1.5, scale: 1 - pos * 0.04 }}
              transition={{ type: 'spring', stiffness: 260, damping: 24 }}
              drag={top ? 'x' : false} dragSnapToOrigin dragElastic={0.6}
              onDragEnd={(_, info) => { if (Math.abs(info.offset.x) > 80) next() }}
              onClick={() => top && next()} data-hover>
              <img src={photo(id)} alt={cap} loading="lazy" draggable={false} className="h-full w-full select-none object-cover" />
              <figcaption className="script absolute inset-x-0 bottom-2 text-center text-2xl text-brio">{cap}</figcaption>
            </motion.figure>
          )
        })}
      </div>
      <div className="mt-8 flex items-center gap-4">
        <button onClick={prev} aria-label="Previous photo" className="grid h-11 w-11 place-items-center rounded-full text-brio ring-2 ring-brio hover:bg-brio hover:text-cream"><ChevronLeft size={20} strokeWidth={3} /></button>
        <span className="wide text-[11px] uppercase tracking-wide text-brio">Flip the cards</span>
        <button onClick={next} aria-label="Next photo" className="grid h-11 w-11 place-items-center rounded-full text-brio ring-2 ring-brio hover:bg-brio hover:text-cream"><ChevronRight size={20} strokeWidth={3} /></button>
      </div>
    </div>
  )
}
