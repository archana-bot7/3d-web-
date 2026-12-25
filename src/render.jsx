// Dev-only: renders each procedural dish to a transparent PNG (used by the cards and the pinned dish section).
import { createRoot } from 'react-dom/client'
import { useEffect } from 'react'
import { Canvas, useThree, useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js'
import { Plated, Studio, Slate } from './three/food'

const id = new URLSearchParams(location.search).get('dish') || 'classico'
const az = parseFloat(new URLSearchParams(location.search).get('az') || '0.55')

function Env() {
  const { gl, scene, camera } = useThree()
  useEffect(() => {
    const pm = new THREE.PMREMGenerator(gl); scene.environment = pm.fromScene(new RoomEnvironment(), 0.04).texture; scene.environmentIntensity = 0.55
    const bq = id === 'basque'; const r = bq ? 10.5 : 6.6; camera.position.set(Math.sin(az) * r, bq ? 5.6 : 3.0, Math.cos(az) * r); camera.lookAt(0, bq ? 0.5 : 0.85, 0)
  }, [])
  let n = 0
  useFrame(() => { if (++n === 6) window.__ready = true })
  return null
}
function Shadow() {
  const t = new THREE.CanvasTexture(Object.assign(document.createElement('canvas'), { width: 128, height: 128 }))
  const g = t.image.getContext('2d'); const gr = g.createRadialGradient(64, 64, 8, 64, 64, 62); gr.addColorStop(0, 'rgba(0,0,0,.55)'); gr.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = gr; g.fillRect(0, 0, 128, 128); t.needsUpdate = true
  return <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.1, 0]}><planeGeometry args={[4.6, 2.6]} /><meshBasicMaterial map={t} transparent depthWrite={false} /></mesh>
}

createRoot(document.getElementById('stage')).render(
  <Canvas shadows dpr={1.5} camera={{ fov: 30 }} gl={{ alpha: true, antialias: true, preserveDrawingBuffer: true }}
    onCreated={({ gl }) => { gl.toneMapping = THREE.ACESFilmicToneMapping; gl.toneMappingExposure = 0.92; gl.setClearColor(0x000000, 0) }}>
    <Env /><Studio />
    <Shadow />
{id !== 'basque' && <Slate w={2.7} d={1.3} />}
    <group position={[0, 0, 0]}><Plated id={id} /></group>
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.095, 0]} receiveShadow><planeGeometry args={[12, 12]} /><shadowMaterial opacity={0.0} /></mesh>
  </Canvas>
)
