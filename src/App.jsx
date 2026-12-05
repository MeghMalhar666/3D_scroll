import { useEffect, useState, Suspense, Component } from 'react'
import { Canvas } from '@react-three/fiber'
import * as THREE from 'three'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import NVIDIAEmblem from './components/NVIDIAEmblem'
import { ParticleSystem } from './components/ParticleSystem'
import { VolumetricLights } from './components/VolumetricLights'
import AcceleratedComputing from './components/AcceleratedComputing'
import Ecosystem from './components/Ecosystem'
import Innovation from './components/Innovation'
import Footer from './components/Footer'
import { NoiseOverlay } from './components/NoiseOverlay'
import { GradientOrbs } from './components/GradientOrbs'
import Hero from './components/Hero'

gsap.registerPlugin(ScrollTrigger)

// Error boundary to catch 3D errors gracefully
class ErrorBoundary extends Component {
  constructor(props) {
    super(props)
    this.state = { hasError: false }
  }
  static getDerivedStateFromError() {
    return { hasError: true }
  }
  componentDidCatch(error, info) {
    console.error('3D Scene Error:', error, info)
  }
  render() {
    if (this.state.hasError) {
      return this.props.fallback
    }
    return this.props.children
  }
}

function HeroCanvas() {
  return (
    <Canvas
      camera={{ position: [0, 0, 5.2], fov: 32 }}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      style={{ width: '100%', height: '100%', display: 'block', position: 'absolute', top: 0, left: 0, zIndex: 0 }}
      onCreated={({ gl }) => {
        gl.setPixelRatio(Math.min(window.devicePixelRatio, 2))
        gl.toneMapping = THREE.ACESFilmicToneMapping
        gl.toneMappingExposure = 1.15
      }}
    >
      <fog attach="fog" args={['#0A0A0A', 4, 18]} />
      
      <ambientLight intensity={0.35} color="#ffffff" />
      
      <directionalLight
        position={[2.5, 5, 3.5]}
        intensity={3.5}
        color="#ffffff"
      />
      
      <directionalLight
        position={[-3.5, 1.5, -2.5]}
        intensity={2.2}
        color="#76B900"
      />
      
      <directionalLight
        position={[0, -3, 2.5]}
        intensity={0.9}
        color="#C0C0C0"
      />
      
      <pointLight
        position={[0, 0, 3.5]}
        intensity={2.5}
        color="#76B900"
        distance={12}
        decay={2}
      />

      <mesh position={[-2.8, 1.8, -1.8]} rotation={[0, 0.6, 0]}>
        <planeGeometry args={[2.4, 0.4]} />
        <meshBasicMaterial color="#ffffff" toneMapped={false} />
      </mesh>
      <mesh position={[2.8, 1, -1.5]} rotation={[0, -0.6, 0.3]}>
        <planeGeometry args={[1.8, 0.3]} />
        <meshBasicMaterial color="#76B900" toneMapped={false} />
      </mesh>
      <mesh position={[0, 2.6, -2.2]} rotation={[0.35, 0, 0]}>
        <planeGeometry args={[3.5, 0.18]} />
        <meshBasicMaterial color="#e8f4ff" toneMapped={false} />
      </mesh>
      
      <NVIDIAEmblem />
      <ParticleSystem />
      <VolumetricLights />
    </Canvas>
  )
}

function App() {
  useEffect(() => {
    console.log('App mounted, loading GSAP...')
    import('gsap/ScrollTrigger').then(({ ScrollTrigger }) => {
      import('gsap').then(({ gsap }) => {
        gsap.registerPlugin(ScrollTrigger)
        console.log('GSAP registered')
      })
    })
  }, [])

  console.log('App rendering')

  return (
    <div className="relative min-h-screen">
      <NoiseOverlay />
      <GradientOrbs />
      
      <main className="relative z-10">
        <Hero />
        <AcceleratedComputing />
        <Ecosystem />
        <Innovation />
        <Footer />
      </main>
    </div>
  )
}

export default App