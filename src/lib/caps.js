const mq = (q) => typeof window !== 'undefined' && window.matchMedia && window.matchMedia(q).matches

function detectWebGL() {
  try {
    const c = document.createElement('canvas')
    const gl = c.getContext('webgl2') || c.getContext('webgl')
    if (!gl) return false
    gl.getExtension('WEBGL_lose_context')?.loseContext()
    return true
  } catch { return false }
}

export const caps = {
  webgl: detectWebGL(),
  reduced: mq('(prefers-reduced-motion: reduce)'),
  coarse: mq('(pointer: coarse)'),
  lowPower:
    window.innerWidth < 768 ||
    (navigator.hardwareConcurrency || 8) <= 4 ||
    (navigator.deviceMemory && navigator.deviceMemory <= 4),
}
