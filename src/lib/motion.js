import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'
import { caps } from './caps'

gsap.registerPlugin(ScrollTrigger)
export { gsap, ScrollTrigger }

let lenis = null
export const getLenis = () => lenis

export function initLenis() {
  if (caps.reduced || lenis) return lenis
  lenis = new Lenis({ lerp: 0.09, wheelMultiplier: 0.95, smoothWheel: true })
  lenis.on('scroll', ScrollTrigger.update)
  gsap.ticker.add((t) => lenis.raf(t * 1000))
  gsap.ticker.lagSmoothing(0)
  return lenis
}

export const lockScroll = (on) => {
  if (lenis) on ? lenis.stop() : lenis.start()
  else document.body.style.overflow = on ? 'hidden' : ''
}

export function scrollToId(sel, offset = 0) {
  const el = document.querySelector(sel)
  if (!el) return
  if (lenis) lenis.scrollTo(el, { offset, duration: 1.8, easing: (t) => 1 - Math.pow(1 - t, 4) })
  else el.scrollIntoView({ behavior: 'smooth' })
}
