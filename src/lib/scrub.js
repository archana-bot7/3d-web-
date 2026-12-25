import { useEffect } from 'react'
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v))
export { clamp }
// Calls cb(progress 0..1) while a tall section scrolls past its sticky child.
export function useScrub(ref, cb) {
  useEffect(() => {
    let raf = 0
    const run = () => {
      raf = 0
      const el = ref.current; if (!el) return
      const r = el.getBoundingClientRect()
      cb(clamp(-r.top / Math.max(1, r.height - window.innerHeight)), r)
    }
    const on = () => { if (!raf) raf = requestAnimationFrame(run) }
    run()
    window.addEventListener('scroll', on, { passive: true })
    window.addEventListener('resize', on)
    return () => { window.removeEventListener('scroll', on); window.removeEventListener('resize', on); cancelAnimationFrame(raf) }
  }, [])
}
export function useInView(ref, cb, margin = '0px') {
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => cb(e.isIntersecting), { rootMargin: margin })
    io.observe(ref.current)
    return () => io.disconnect()
  }, [])
}
