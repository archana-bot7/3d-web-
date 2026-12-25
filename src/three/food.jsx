import { useMemo } from 'react'
import * as THREE from 'three'
import { mergeVertices } from 'three/examples/jsm/utils/BufferGeometryUtils.js'

/* ------------------------------------------------------------------ helpers */
const cache = {}
function canvasTex(key, w, h, draw) {
  if (cache[key]) return cache[key]
  const c = document.createElement('canvas'); c.width = w; c.height = h
  draw(c.getContext('2d'), w, h)
  const t = new THREE.CanvasTexture(c)
  t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; t.wrapS = THREE.RepeatWrapping
  return (cache[key] = t)
}
const rnd = (s) => { const x = Math.sin(s * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x) }

function breadTexture() {
  return canvasTex('bread', 256, 256, (g, w, h) => {
    // v=0 is the base of the lathe, v=1 is the crumb top
    const grd = g.createLinearGradient(0, h, 0, 0)
    grd.addColorStop(0, '#6e3510'); grd.addColorStop(0.3, '#b86a22'); grd.addColorStop(0.66, '#d78e38'); grd.addColorStop(1, '#ecbb6a')
    g.fillStyle = grd; g.fillRect(0, 0, w, h)
    for (let i = 0; i < 1800; i++) {
      g.fillStyle = `rgba(${rnd(i) > 0.5 ? '120,64,16' : '255,230,170'},${0.05 + rnd(i + 9) * 0.12})`
      g.beginPath(); g.arc(rnd(i + 1) * w, rnd(i + 2) * h, 0.6 + rnd(i + 3) * 2.2, 0, 7); g.fill()
    }
  })
}
function salamiTexture() {
  return canvasTex('salami', 256, 256, (g, w, h) => {
    g.fillStyle = '#a3302f'; g.fillRect(0, 0, w, h)
    for (let i = 0; i < 70; i++) {
      g.fillStyle = `rgba(250,226,214,${0.75 + rnd(i) * 0.25})`
      g.beginPath(); g.arc(rnd(i + 5) * w, rnd(i + 6) * h, 4 + rnd(i + 7) * 9, 0, 7); g.fill()
    }
    g.strokeStyle = 'rgba(70,16,20,.55)'; g.lineWidth = 14; g.beginPath(); g.arc(w / 2, h / 2, w / 2, 0, 7); g.stroke()
  })
}
function slateTexture() {
  return canvasTex('slate', 256, 256, (g, w, h) => {
    g.fillStyle = '#34363a'; g.fillRect(0, 0, w, h)
    for (let i = 0; i < 1600; i++) { g.fillStyle = `rgba(${rnd(i) > 0.5 ? '255,255,255' : '0,0,0'},${0.03 + rnd(i + 3) * 0.06})`; g.fillRect(rnd(i + 1) * w, rnd(i + 2) * h, 1 + rnd(i + 4) * 14, 1 + rnd(i + 5) * 2) }
  })
}
function flagTexture(text) {
  return canvasTex('flag' + text, 256, 160, (g, w, h) => {
    g.fillStyle = '#c4143c'; g.fillRect(0, 0, w, h)
    g.fillStyle = '#f3eee0'; g.font = '900 54px Archivo, Arial Black, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'
    g.save(); g.translate(w / 2, h / 2 + 4); g.rotate(-0.06); g.fillText(text, 0, 0); g.restore()
  })
}

const Mat = ({ c, r = 0.55, m = 0, ...o }) => <meshStandardMaterial color={c} roughness={r} metalness={m} {...o} />
const Glossy = ({ c, ...o }) => <meshPhysicalMaterial color={c} roughness={0.3} clearcoat={0.8} clearcoatRoughness={0.25} {...o} />

function latheFrom(pts, seg = 64) {
  const v = pts.map(([x, y]) => new THREE.Vector2(x, y))
  const curve = new THREE.SplineCurve(v)
  return new THREE.LatheGeometry(curve.getPoints(48).map((p) => new THREE.Vector2(Math.max(p.x, 0), p.y)), seg)
}

/* ------------------------------------------------------------------ pieces */
export function Bread({ s = 1 }) {
  const geo = useMemo(() => latheFrom([[0, 0], [0.84, 0], [0.98, 0.08], [1.05, 0.26], [1.03, 0.46], [0.95, 0.6], [0.8, 0.65], [0.55, 0.6], [0.3, 0.56], [0, 0.55]], 72), [])
  return <mesh geometry={geo} scale={s} castShadow><meshStandardMaterial map={breadTexture()} roughness={0.85} /></mesh>
}

export function Mound({ color = '#d9a58b', seed = 1, r = 0.74, h = 0.5 }) {
  const geo = useMemo(() => {
    let g = new THREE.IcosahedronGeometry(1, 5); g.deleteAttribute('normal'); g.deleteAttribute('uv'); g = mergeVertices(g, 1e-4)
    const p = g.attributes.position, v = new THREE.Vector3()
    for (let i = 0; i < p.count; i++) {
      v.fromBufferAttribute(p, i); const n = v.clone().normalize()
      const d = 1 + 0.085 * Math.sin(n.x * 9 + seed) * Math.sin(n.y * 8 + seed * 2) + 0.06 * Math.sin(n.z * 15 + seed * 3) + 0.04 * Math.sin((n.x + n.z) * 24 + seed)
      v.copy(n).multiplyScalar(d); p.setXYZ(i, v.x, Math.max(v.y, -0.2) * 1, v.z)
    }
    g.computeVertexNormals(); return g
  }, [seed])
  return <mesh geometry={geo} scale={[r, h, r]} castShadow><Mat c={color} r={0.7} /></mesh>
}

export function Specks({ n = 14, radius = 0.5, y = 0.2, color = '#4f8a2c', size = 0.05, seed = 1 }) {
  const items = useMemo(() => Array.from({ length: n }, (_, i) => { const a = rnd(i + seed) * 6.28, d = Math.sqrt(rnd(i + seed + 40)) * radius; return [Math.cos(a) * d, y + (0.15 - d * 0.2) * 0, Math.sin(a) * d, rnd(i + 5) * 3] }), [n, radius, y, seed])
  return <group>{items.map((p, i) => <mesh key={i} position={[p[0], p[1], p[2]]} rotation={[p[3], p[3] * 2, 0]}><boxGeometry args={[size * 1.6, size * 0.5, size]} /><Mat c={color} /></mesh>)}</group>
}

export function Olive({ black = false, s = 1 }) {
  return (
    <group scale={s}>
      <mesh scale={[1, 1.18, 1]} castShadow><sphereGeometry args={[0.24, 32, 24]} /><Glossy c={black ? '#2a1a2b' : '#96ad3b'} /></mesh>
      {!black && <mesh position={[0, 0.27, 0.03]} rotation={[0.4, 0, 0]}><sphereGeometry args={[0.09, 16, 12]} /><Glossy c="#d6342b" /></mesh>}
    </group>
  )
}

export function SalamiSlice({ s = 1 }) {
  return (
    <mesh scale={s} castShadow>
      <cylinderGeometry args={[0.46, 0.46, 0.08, 40]} />
      <meshStandardMaterial attach="material-0" color="#8c2a2c" roughness={0.6} />
      <meshStandardMaterial attach="material-1" map={salamiTexture()} roughness={0.55} />
      <meshStandardMaterial attach="material-2" map={salamiTexture()} roughness={0.55} />
    </mesh>
  )
}

export function Shrimp({ s = 1 }) {
  const parts = useMemo(() => {
    const c = new THREE.CatmullRomCurve3([[-0.55, -0.05, 0], [-0.35, 0.3, 0], [0.05, 0.48, 0], [0.42, 0.3, 0], [0.5, -0.08, 0]].map((a) => new THREE.Vector3(...a)))
    return c.getPoints(7).map((p, i, a) => ({ p, r: 0.25 - (i / a.length) * 0.12 }))
  }, [])
  return (
    <group scale={s}>
      {parts.map(({ p, r }, i) => <mesh key={i} position={p} castShadow><sphereGeometry args={[r, 20, 16]} /><Glossy c={i < 3 ? '#ff9a7a' : i % 2 ? '#ff8a66' : '#ff6f4d'} /></mesh>)}
      {[-0.35, 0, 0.35].map((a, i) => <mesh key={i} position={[0.58, -0.2, 0]} rotation={[0, 0, a - 0.1]}><coneGeometry args={[0.07, 0.3, 12]} /><Glossy c="#ff6f4d" /></mesh>)}
      <mesh position={[-0.65, 0.0, 0.1]}><sphereGeometry args={[0.035, 8, 8]} /><Mat c="#1a1010" /></mesh>
      <mesh position={[-0.65, 0.0, -0.1]}><sphereGeometry args={[0.035, 8, 8]} /><Mat c="#1a1010" /></mesh>
    </group>
  )
}

export function Gherkin({ s = 1 }) {
  return (
    <group scale={s}>
      <mesh rotation={[0, 0, Math.PI / 2]} scale={[1, 1, 0.8]} castShadow><capsuleGeometry args={[0.17, 0.72, 10, 20]} /><Glossy c="#5f8f2c" /></mesh>
      {Array.from({ length: 9 }, (_, i) => <mesh key={i} position={[-0.4 + i * 0.1, 0.13 + (i % 2) * 0.02, (i % 3 - 1) * 0.05]}><sphereGeometry args={[0.025, 8, 8]} /><Mat c="#a9cf6a" /></mesh>)}
    </group>
  )
}

export function OnionRing({ s = 1 }) {
  return <group scale={s}><mesh rotation={[Math.PI / 2, 0, 0]} castShadow><torusGeometry args={[0.32, 0.045, 14, 40]} /><Glossy c="#b35f8d" /></mesh><mesh rotation={[Math.PI / 2, 0, 0]}><torusGeometry args={[0.24, 0.03, 12, 36]} /><Glossy c="#e9c8dc" /></mesh></group>
}

export function Lemon({ s = 1 }) {
  return (
    <mesh scale={s} rotation={[Math.PI / 2, 0, 0]} castShadow>
      <cylinderGeometry args={[0.46, 0.46, 0.12, 36, 1, false, 0, Math.PI]} />
      <meshStandardMaterial attach="material-0" color="#f2bd0c" roughness={0.45} side={THREE.DoubleSide} />
      <meshStandardMaterial attach="material-1" color="#fff0a4" roughness={0.4} />
      <meshStandardMaterial attach="material-2" color="#fff0a4" roughness={0.4} />
    </mesh>
  )
}

export function Mozz({ s = 1 }) { return <mesh scale={s} castShadow><sphereGeometry args={[0.3, 32, 24]} /><Glossy c="#fbf7ee" /></mesh> }

export function CheeseWedge({ s = 1, c = '#f4cf63' }) {
  const geo = useMemo(() => { const sh = new THREE.Shape(); sh.moveTo(0, 0); sh.lineTo(0.7, 0); sh.lineTo(0, 0.38); sh.closePath(); return new THREE.ExtrudeGeometry(sh, { depth: 0.34, bevelEnabled: true, bevelSize: 0.015, bevelThickness: 0.015, bevelSegments: 2 }) }, [])
  return <mesh geometry={geo} scale={s} castShadow><Mat c={c} r={0.5} /></mesh>
}

export function Tomato({ half = false, s = 1 }) {
  return (
    <group scale={s}>
      <mesh scale={[1, half ? 0.7 : 1, 1]} castShadow><sphereGeometry args={[0.2, 24, 18]} /><Glossy c="#e23a2c" /></mesh>
      {half && <mesh position={[0, 0.1, 0]} rotation={[-Math.PI / 2, 0, 0]}><circleGeometry args={[0.13, 16]} /><Mat c="#ffb347" /></mesh>}
    </group>
  )
}

export function Basil({ s = 1, rot = 0 }) {
  return <mesh scale={[0.4 * s, 0.03 * s, 0.26 * s]} rotation={[0, rot, 0.15]} castShadow><sphereGeometry args={[1, 20, 12]} /><Glossy c="#2f8f36" /></mesh>
}

export function Pic({ h = 1.5, flag, s = 1 }) {
  return (
    <group scale={s}>
      <mesh position={[0, h / 2, 0]}><cylinderGeometry args={[0.022, 0.022, h, 8]} /><Mat c="#e6c47a" /></mesh>
      <mesh position={[0, h + 0.08, 0]}><torusGeometry args={[0.07, 0.014, 8, 20]} /><Mat c="#e6c47a" /></mesh>
      {flag && <Flag y={h - 0.3} text={flag} />}
    </group>
  )
}
function Flag({ y, text }) {
  return (
    <mesh position={[0.34, y, 0]} rotation={[0, 0.12, 0]} castShadow>
      <planeGeometry args={[0.62, 0.4, 8, 4]} />
      <meshStandardMaterial map={flagTexture(text)} side={THREE.DoubleSide} roughness={0.7} />
    </mesh>
  )
}

export function Mushroom({ s = 1 }) {
  return (
    <group scale={s}>
      <mesh position={[0, 0.12, 0]} scale={[1, 0.62, 1]} castShadow><sphereGeometry args={[0.28, 24, 16, 0, Math.PI * 2, 0, Math.PI / 1.7]} /><Glossy c="#9b6a45" /></mesh>
      <mesh position={[0, 0.04, 0]}><cylinderGeometry args={[0.07, 0.1, 0.18, 14]} /><Mat c="#ead9b8" /></mesh>
    </group>
  )
}

export function Slate({ w = 3.2, d = 1.5, y = -0.04 }) {
  const t = slateTexture()
  return <mesh position={[0, y, 0]} receiveShadow><boxGeometry args={[w, 0.08, d]} /><meshStandardMaterial map={t} roughness={0.9} /></mesh>
}

function Cheese({ s = 1 }) { // melted cap with drips
  return (
    <group scale={s}>
      <mesh scale={[1.04, 0.3, 1.04]} position={[0, 0.02, 0]} castShadow><sphereGeometry args={[1, 40, 20, 0, Math.PI * 2, 0, Math.PI / 2]} /><Glossy c="#f6d062" /></mesh>
      {[[1.02, 0.3, 0.12, 0.5], [-0.8, 0.66, 0.13, 0.42], [0.2, -1.04, 0.12, 0.46], [-0.4, 0.96, 0.11, 0.3], [-1.0, -0.3, 0.1, 0.34]].map(([x, z, r, l], i) => (
        <mesh key={i} position={[x, -l / 2 + 0.02, z]}><capsuleGeometry args={[r, l, 8, 14]} /><Glossy c="#f6d062" /></mesh>
      ))}
      <Specks n={12} radius={0.6} y={0.3} color="#3a2a1a" size={0.03} seed={7} />
    </group>
  )
}

/* ------------------------------------------------------------------ plated dishes (origin = plate surface) */
export function Dish({ kind = 'classico', flag = null, s = 1 }) {
  return (
    <group scale={s}>
      <Bread />
      {kind === 'classico' && (<>
        <group position={[0, 0.5, 0]}><Mound seed={2} />
          <group position={[0.1, 0.34, 0.05]}><Mozz /></group>
          <group position={[-0.35, 0.25, 0.3]} rotation={[0.3, 0.8, 0.2]}><Shrimp s={0.7} /></group>
          <group position={[0.05, 0.3, -0.45]} rotation={[0, 0.4, 0.4]}><Lemon s={0.9} /></group>
          <Specks n={18} radius={0.6} y={0.26} />
        </group>
        <Pic h={2.1} flag={flag ?? 'QUBIT'} />
      </>)}
      {kind === 'burrata' && (<group position={[0, 0.56, 0]}>
        <mesh position={[0, 0.3, 0]} castShadow><sphereGeometry args={[0.55, 36, 28]} /><Glossy c="#fffaf0" /></mesh>
        <mesh position={[0, 0.84, 0]} rotation={[0, 0, 0]}><coneGeometry args={[0.1, 0.18, 14]} /><Glossy c="#fffaf0" /></mesh>
        <group position={[0.58, 0.14, 0.1]}><Tomato half /></group><group position={[-0.5, 0.14, 0.3]}><Tomato half s={0.9} /></group><group position={[0.1, 0.14, -0.62]}><Tomato half s={1.05} /></group>
        <group position={[-0.1, 0.8, 0.25]}><Basil rot={0.5} s={1.2} /></group><group position={[0.28, 0.72, -0.1]}><Basil rot={-0.6} s={1} /></group>
        <Specks n={16} radius={0.5} y={0.58} color="#222" size={0.03} seed={3} />
      </group>)}
      {kind === 'suisse' && (<>
        <group position={[0, 0.5, 0]}><Cheese s={0.98} /></group>
        <Pic h={1.9} />
        <group position={[0, 1.15, 0]} rotation={[0, 0.4, 0.15]}><Gherkin s={0.7} /></group>
        <group position={[0, 1.55, 0]}><mesh scale={[1, 1.1, 1]} castShadow><sphereGeometry args={[0.2, 24, 18]} /><Glossy c="#fffbf0" /></mesh></group>
      </>)}
      {kind === 'vasco' && (<>
        <group position={[0, 0.58, 0]}>
          <group position={[0, 0.03, 0]} rotation={[0.1, 0.2, 0.05]}><SalamiSlice /></group>
          <group position={[0.1, 0.13, 0.08]} rotation={[-0.1, 1.0, 0.1]}><SalamiSlice s={0.9} /></group>
          <group position={[-0.1, 0.23, -0.05]} rotation={[0.12, 2.1, 0]}><SalamiSlice s={0.8} /></group>
          <group position={[0.35, 0.16, 0.45]} rotation={[0, 0.5, 0.2]}><Gherkin s={0.75} /></group>
        </group>
        <Pic h={1.6} /><group position={[0, 1.1, 0]}><Olive black s={1.1} /></group><group position={[0, 1.45, 0]}><Olive s={1.1} /></group>
      </>)}
      {kind === 'bretonne' && (<group position={[0, 0.55, 0]}>
        <Mound color="#f6c1b0" seed={5} r={0.6} h={0.28} />
        <group position={[-0.45, 0.2, 0.2]} rotation={[0, 0.6, 0.25]}><Shrimp s={0.62} /></group>
        <group position={[0.35, 0.22, -0.1]} rotation={[0, 3.6, -0.2]}><Shrimp s={0.62} /></group>
        <group position={[0.05, 0.2, 0.55]} rotation={[0, 1.6, 0.1]}><Shrimp s={0.55} /></group>
        <group position={[0, 0.32, -0.6]} rotation={[0, 0.1, 0.3]}><Lemon s={0.9} /></group>
        <Specks n={22} radius={0.7} y={0.2} color="#3f8c2a" />
      </group>)}
      {kind === 'forestiere' && (<group position={[0, 0.56, 0]}>
        <Mound color="#f2e6cf" seed={8} r={0.82} h={0.2} />
        {[[-0.4, 0.05, 0.1, 1.15], [0.35, 0.05, 0.2, 1], [0.05, 0.05, -0.45, 1.1], [0.5, 0.05, -0.2, 0.8]].map(([x, y, z, s], i) => <group key={i} position={[x, y + 0.1, z]} rotation={[0, i, 0.1]}><Mushroom s={s * 1.2} /></group>)}
        <Specks n={24} radius={0.7} y={0.28} color="#3f8c2a" />
        <group position={[0.2, 0.25, 0.4]} rotation={[0.4, 0.5, 0.2]}><CheeseWedge s={0.35} c="#f7e7b0" /></group>
      </group>)}
    </group>
  )
}

export function Cazuela() {
  const pot = useMemo(() => latheFrom([[0, 0], [0.9, 0], [1.06, 0.08], [1.14, 0.3], [1.18, 0.5], [1.12, 0.55], [1.02, 0.52], [1.0, 0.46], [0.9, 0.46]], 60), [])
  return (
    <group>
      <mesh geometry={pot} castShadow><Glossy c="#1c1c1f" metalness={0.3} /></mesh>
      <mesh position={[0, 0.4, 0]} rotation={[-Math.PI / 2, 0, 0]}><circleGeometry args={[0.98, 40]} /><Glossy c="#c4361e" /></mesh>
      {Array.from({ length: 11 }, (_, i) => { const a = i * 2.4, d = 0.18 + (i % 4) * 0.16; return <mesh key={i} position={[Math.cos(a) * d, 0.5 + (i % 3) * 0.06, Math.sin(a) * d]} rotation={[i, i * 2, 0]} castShadow><boxGeometry args={[0.34, 0.3, 0.34]} /><Glossy c="#efc361" /></mesh> })}
      <mesh position={[0, 0.8, 0]} rotation={[Math.PI / 2, 0, 0.3]}><torusKnotGeometry args={[0.3, 0.04, 90, 8, 2, 3]} /><Glossy c="#fff6e6" /></mesh>
      <Specks n={18} radius={0.8} y={0.78} color="#3f8c2a" />
      <mesh position={[1.45, 0.4, 0]} rotation={[0, 0, Math.PI / 2]}><capsuleGeometry args={[0.07, 0.6, 6, 12]} /><Mat c="#1c1c1f" r={0.4} /></mesh>
    </group>
  )
}

export function Tiramisu() {
  return (
    <group>
      <mesh position={[0, 0.2, 0]} castShadow><boxGeometry args={[1.5, 0.4, 1.5]} /><Mat c="#6a3b22" r={0.9} /></mesh>
      <mesh position={[0, 0.6, 0]} castShadow><boxGeometry args={[1.5, 0.4, 1.5]} /><Mat c="#f6e6c6" r={0.9} /></mesh>
      <mesh position={[0, 0.94, 0]} castShadow><boxGeometry args={[1.5, 0.28, 1.5]} /><Mat c="#fbf1d8" r={0.9} /></mesh>
      <mesh position={[0, 1.09, 0]} castShadow><boxGeometry args={[1.5, 0.04, 1.5]} /><Mat c="#4e2a18" r={1} /></mesh>
      <group position={[0.15, 1.18, 0.1]}><Basil s={1.2} rot={0.4} /></group>
      <group position={[-0.1, 1.22, -0.1]}><Tomato s={0.5} /></group>
      <Specks n={30} radius={0.65} y={1.12} color="#4e2a18" size={0.05} seed={4} />
    </group>
  )
}

/* ------------------------------------------------------------------ burnt basque cheesecake (hero piece) */
function cakeTopTex(R) {
  const t = canvasTex('cktop', 512, 512, (g, w, h) => {
    const gr = g.createRadialGradient(w / 2, h / 2, 10, w / 2, h / 2, w / 2)
    gr.addColorStop(0, '#e08f32'); gr.addColorStop(0.5, '#bd5a1c'); gr.addColorStop(0.85, '#7a2d0e'); gr.addColorStop(1, '#3d1407')
    g.fillStyle = gr; g.fillRect(0, 0, w, h)
    for (let i = 0; i < 90; i++) { const x = rnd(i + 1) * w, y = rnd(i + 2) * h, r = 18 + rnd(i + 3) * 50, gg = g.createRadialGradient(x, y, 0, x, y, r); gg.addColorStop(0, `rgba(40,12,4,${0.12 + rnd(i) * 0.18})`); gg.addColorStop(1, 'rgba(40,12,4,0)'); g.fillStyle = gg; g.fillRect(x - r, y - r, r * 2, r * 2) }
    for (let i = 0; i < 40; i++) { g.fillStyle = `rgba(255,196,110,${0.05 + rnd(i + 9) * 0.1})`; g.beginPath(); g.ellipse(rnd(i + 4) * w, rnd(i + 5) * h, 6 + rnd(i + 6) * 30, 3 + rnd(i + 7) * 10, rnd(i + 8) * 3, 0, 7); g.fill() }
  })
  t.wrapS = t.wrapT = THREE.ClampToEdgeWrapping; t.repeat.set(1 / (2 * R), 1 / (2 * R)); t.offset.set(0.5, 0.5)
  return t
}
function cakeFaceTex() {
  return canvasTex('ckface', 64, 256, (g, w, h) => {
    const gr = g.createLinearGradient(0, 0, 0, h)
    gr.addColorStop(0, '#7c3410'); gr.addColorStop(0.06, '#b9631f'); gr.addColorStop(0.13, '#e8b567'); gr.addColorStop(0.24, '#f6dd94'); gr.addColorStop(1, '#fbeab0')
    g.fillStyle = gr; g.fillRect(0, 0, w, h)
    for (let i = 0; i < 40; i++) { g.fillStyle = `rgba(190,140,60,${0.08 + rnd(i) * 0.1})`; g.beginPath(); g.arc(rnd(i + 1) * w, 50 + rnd(i + 2) * (h - 60), 1 + rnd(i + 3) * 2.4, 0, 7); g.fill() }
  })
}
function CakeSlice({ a, R, H, top, side, face }) {
  const b = 0.05, bt = 0.07, hh = a / 2
  const geo = useMemo(() => {
    const sh = new THREE.Shape(); const ap = b / Math.sin(hh)
    const Rr = R - b, a0 = Math.asin(b / Rr)
    sh.moveTo(ap * Math.cos(hh), ap * Math.sin(hh)); sh.lineTo(Rr * Math.cos(a0), Rr * Math.sin(a0)); sh.absarc(0, 0, Rr, a0, a - a0, false); sh.lineTo(ap * Math.cos(hh), ap * Math.sin(hh))
    const g = new THREE.ExtrudeGeometry(sh, { depth: H - 2 * bt, bevelEnabled: true, bevelThickness: bt, bevelSize: b, bevelSegments: 4, curveSegments: 28 })
    g.translate(0, 0, bt); return g
  }, [a, R, H])
  const fh = H - 2 * bt, W = R + 0.02
  return (
    <group>
      <mesh geometry={geo} rotation={[-Math.PI / 2, 0, 0]} material={[top, side]} castShadow />
      <mesh position={[W / 2 - 0.02, H / 2, 0.004]}><planeGeometry args={[W, fh]} /><primitive object={face} attach="material" /></mesh>
      <group rotation={[0, a, 0]}><mesh position={[W / 2 - 0.02, H / 2, -0.004]}><planeGeometry args={[W, fh]} /><primitive object={face} attach="material" /></mesh></group>
    </group>
  )
}
export function Cheesecake({ flag = 'QUBIT', s = 1, paperScale = 1, flagScale = 1 }) {
  const R = 1.55, H = 0.95, N = 8, a = (Math.PI * 2) / N
  const mats = useMemo(() => {
    const top = new THREE.MeshPhysicalMaterial({ map: cakeTopTex(R), roughness: 0.4, clearcoat: 0.5, clearcoatRoughness: 0.35 })
    const side = new THREE.MeshStandardMaterial({ color: '#8a3b12', roughness: 0.6 })
    const ft = cakeFaceTex(); const face = new THREE.MeshStandardMaterial({ map: ft, roughness: 0.75, side: THREE.DoubleSide })
    return { top, side, face }
  }, [])
  const paper = useMemo(() => {
    const sh = new THREE.Shape(); const n = 28
    for (let i = 0; i < n; i++) { const t = (i / n) * Math.PI * 2, r = 2.7 + rnd(i + 20) * 0.25; const x = Math.cos(t) * r * 1.12, y = Math.sin(t) * r; i ? sh.lineTo(x, y) : sh.moveTo(x, y) }
    return new THREE.ShapeGeometry(sh)
  }, [])
  const pull = { 0: 0.62, 4: 0.1 }
  return (
    <group scale={s}>
      <mesh geometry={paper} rotation={[-Math.PI / 2, 0, 0.35]} position={[0, -0.012, 0.1]} scale={paperScale} receiveShadow><meshStandardMaterial color="#f6f0e2" roughness={1} side={THREE.DoubleSide} /></mesh>
      {Array.from({ length: N }, (_, i) => {
        const d = 0.06 + (pull[i] || 0), mid = a / 2
        return (
          <group key={i} rotation={[0, i * a, 0]}>
            <group position={[d * Math.cos(mid), pull[i] > 0.5 ? 0.02 : 0, -d * Math.sin(mid)]} rotation={[0, pull[i] > 0.5 ? -0.1 : 0, 0]}>
              <CakeSlice a={a} R={R} H={H} top={mats.top} side={mats.side} face={mats.face} />
            </group>
          </group>
        )
      })}
      <group position={[0.06, H - 0.04, 0.04]} rotation={[0, 0, -0.06]}><Pic h={1.5} flag={flag} s={flagScale} /></group>
    </group>
  )
}

/* ------------------------------------------------------------------ studio lighting used by every canvas */
export function Studio({ shadows = true }) {
  return (
    <>
      <hemisphereLight args={['#fff4e2', '#5a2431', 0.55]} />
      <directionalLight position={[-3, 6, 4]} intensity={2.3} color="#fff0d6" castShadow={shadows} shadow-mapSize={[1024, 1024]} shadow-camera-left={-4} shadow-camera-right={4} shadow-camera-top={4} shadow-camera-bottom={-4} />
      <directionalLight position={[4, 2, -3]} intensity={1.2} color="#ffc9a8" />
      <pointLight position={[2.5, 1.5, 4]} intensity={4} color="#ffffff" distance={12} />
    </>
  )
}

export const DISH_LIST = [
  { id: 'burrata', kind: 'burrata' }, { id: 'suisse', kind: 'suisse' }, { id: 'vasco', kind: 'vasco' }, { id: 'bretonne', kind: 'bretonne' },
  { id: 'forestiere', kind: 'forestiere' }, { id: 'classico', kind: 'classico' }, { id: 'brava', kind: 'brava' }, { id: 'dolce', kind: 'dolce' }, { id: 'basque', kind: 'basque' },
]
export function Plated({ id }) {
  if (id === 'brava') return <Cazuela />
  if (id === 'dolce') return <Tiramisu />
  if (id === 'basque') return <Cheesecake />
  return <Dish kind={id} flag={id === 'classico' ? 'QUBIT' : null} />
}
