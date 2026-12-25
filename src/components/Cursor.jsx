import { useEffect, useRef } from 'react'
import { caps } from '../lib/caps'
export default function Cursor() {
  const el = useRef()
  useEffect(() => {
    if (caps.coarse) return
    let x = -100, y = -100, cx = x, cy = y, s = 1, raf
    const mv = (e) => { x = e.clientX; y = e.clientY; s = e.target.closest?.('a,button,input,select,textarea,label,[data-hover]') ? 2.4 : 1 }
    const loop = () => { cx += (x - cx) * 0.22; cy += (y - cy) * 0.22; if (el.current) el.current.style.transform = `translate(${cx - 12}px,${cy - 12}px) scale(${s})`; raf = requestAnimationFrame(loop) }
    window.addEventListener('pointermove', mv); raf = requestAnimationFrame(loop)
    return () => { window.removeEventListener('pointermove', mv); cancelAnimationFrame(raf) }
  }, [])
  if (caps.coarse) return null
  return <div ref={el} aria-hidden className="pointer-events-none fixed left-0 top-0 z-[100] h-6 w-6 rounded-full bg-sun ring-2 ring-wine mix-blend-normal transition-[scale]" style={{ opacity: 0.92 }} />
}
