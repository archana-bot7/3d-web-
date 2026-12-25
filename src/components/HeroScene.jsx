import { useEffect, useRef } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js'
import { Olive, Tomato, Basil, Lemon, Shrimp, Gherkin, OnionRing, CheeseWedge, Mushroom, SalamiSlice, Cheesecake, Studio } from '../three/food'

const clamp = (v, a, b) => Math.min(b, Math.max(a, v))

function Env({ onReady }) {
  const { gl, scene } = useThree()
  useEffect(() => {
    const pm = new THREE.PMREMGenerator(gl)
    scene.environment = pm.fromScene(new RoomEnvironment(), 0.04).texture
    scene.environmentIntensity = 0.55
    onReady?.()
  }, [])
  return null
}

function Floater({ children, p, s = 1, depth = 1, spin = 0.35, bob = 0.22, ph = 0, k, sc }) {
  const g = useRef()
  useFrame(({ clock, pointer }) => {
    const t = clock.elapsedTime, e = sc.current, m = g.current
    m.position.x = p[0] * k * (1 + e * 1.3) + pointer.x * 0.4 * depth
    m.position.y = p[1] * (1 + e * 0.5) + Math.sin(t * 0.9 + ph) * bob + pointer.y * 0.28 * depth + e * 2.4
    m.position.z = p[2]
    m.rotation.y = t * spin + ph
    m.rotation.x = Math.sin(t * 0.6 + ph) * 0.45 + 0.35
    m.rotation.z = Math.sin(t * 0.4 + ph) * 0.3 + e * 1.4
    m.scale.setScalar(s * Math.max(k, 0.72) * (1 - e * 0.3))
  })
  return <group ref={g}>{children}</group>
}

function Hero3D({ sc }) {
  const { size } = useThree()
  const aspect = size.width / size.height
  const k = clamp(aspect / 1.6, 0.42, 1)
  const hero = useRef()
  useFrame(({ clock, pointer }) => {
    const t = clock.elapsedTime, e = sc.current, g = hero.current
    g.rotation.y += ((pointer.x * 0.45 + Math.sin(t * 0.5) * 0.12 - 0.25) - g.rotation.y) * 0.06
    g.rotation.x = 0.42 + pointer.y * -0.12
    g.position.y = -1.0 + Math.sin(t * 1.1) * 0.08 + e * -1.2
    g.scale.setScalar((aspect < 0.8 ? 0.58 : 1.1) * (1 - e * 0.35))
  })
  return (
    <>
      <group ref={hero} position={[0, -1.0, 0]}><Cheesecake flag="QUBIT" paperScale={0.72} flagScale={1.25} /></group>
    </>
  )
}

export default function HeroScene({ active, sc, onReady }) {
  return (
    <Canvas dpr={[1, window.innerWidth < 768 ? 1.25 : 1.75]} camera={{ fov: 28, position: [0, 1.2, 14] }} frameloop={active ? 'always' : 'never'}
      gl={{ alpha: true, antialias: true, powerPreference: 'high-performance' }}
      onCreated={({ gl, camera }) => { gl.toneMapping = THREE.ACESFilmicToneMapping; gl.toneMappingExposure = 0.95; gl.setClearColor(0x000000, 0); camera.lookAt(0, 0.2, 0) }}>
      <Env onReady={onReady} />
      <Studio shadows={false} />
      <Hero3D sc={sc} />
    </Canvas>
  )
}
