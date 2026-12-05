'use client'

import React, { useRef, useEffect, useState, Suspense } from 'react'
import { Canvas } from '@react-three/fiber'
import * as THREE from 'three'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import NVIDIAEmblem from './NVIDIAEmblem'
import { ParticleSystem } from './ParticleSystem'
import { VolumetricLights } from './VolumetricLights'

gsap.registerPlugin(ScrollTrigger)

class ErrorBoundary extends React.Component {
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
      
      <ambientLight intensity={0.25} color="#ffffff" />
      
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

function HeroContent() {
  const contentRef = useRef(null)

  useEffect(() => {
    if (!contentRef.current) return
    
    // Force visibility immediately
    const elements = contentRef.current.querySelectorAll('[data-animate]')
    elements.forEach(el => {
      el.style.opacity = '1'
      el.style.transform = 'translateY(0)'
    })

    // Then enhance with GSAP if available
    try {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })
      tl.fromTo('.hero-eyebrow', { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.9, delay: 0.4 })
        .fromTo('.hero-headline', { opacity: 0, y: 50 }, { opacity: 1, y: 0, duration: 1.2 }, '-=0.5')
        .fromTo('.hero-subtext', { opacity: 0, y: 35 }, { opacity: 1, y: 0, duration: 1 }, '-=0.7')
        .fromTo('.hero-cta', { opacity: 0, y: 35 }, { opacity: 1, y: 0, duration: 0.8, stagger: 0.12 }, '-=0.5')
        .fromTo('.hero-scroll', { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.8 }, '-=0.3')
      return () => tl.kill()
    } catch (e) {
      console.warn('GSAP not available:', e)
    }
  }, [])

  return (
    <div ref={contentRef} className="relative z-20 flex flex-col items-center justify-center min-h-screen px-6 md:px-12 lg:px-20 xl:px-32 text-center" style={{ position: 'relative', zIndex: 20 }}>
      <div className="max-w-6xl w-full">
        <p className="hero-eyebrow eyebrow" data-animate style={{ opacity: 1, visibility: 'visible' }}>THE ENGINE OF MODERN COMPUTING</p>
        <h1 className="hero-headline heading-xl mb-10" data-animate style={{ opacity: 1, visibility: 'visible' }}>
          THE FUTURE<br />
          <span className="text-gradient-green">IS COMPUTED.</span>
        </h1>
        <p className="hero-subtext body-xl text-silver/65 mb-16 max-w-3xl mx-auto leading-relaxed" data-animate style={{ opacity: 1, visibility: 'visible' }}>
          Accelerating the world&apos;s most ambitious ideas through accelerated computing and artificial intelligence.
        </p>
        <div className="hero-cta flex flex-col sm:flex-row items-center justify-center gap-6" data-animate style={{ opacity: 1, visibility: 'visible' }}>
          <button className="btn-primary"><span>Explore NVIDIA</span></button>
          <button className="btn-secondary"><span>Discover the Technology</span></button>
        </div>
      </div>
      
      <div className="hero-scroll absolute bottom-14 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4" data-animate style={{ opacity: 1, visibility: 'visible' }}>
        <div className="w-px h-20 bg-gradient-to-b from-transparent via-nvidia-green/60 to-transparent" />
        <div className="flex items-center gap-2 text-xs tracking-[0.25em] uppercase text-silver/45">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
            <path d="M12 5v14M19 12l-7 7-7-7" />
          </svg>
          SCROLL TO BEGIN
        </div>
      </div>
    </div>
  )
}

function Hero() {
  const [webglSupported, setWebglSupported] = useState(null)
  const [webglError, setWebglError] = useState(false)

  useEffect(() => {
    try {
      const canvas = document.createElement('canvas')
      const gl = canvas.getContext('webgl2', { preserveDrawingBuffer: true }) || canvas.getContext('webgl', { preserveDrawingBuffer: true })
      setWebglSupported(!!gl)
    } catch (e) {
      setWebglSupported(false)
    }
  }, [])

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-nvidia-black" style={{ position: 'relative' }}>
      {/* 3D Background - non-blocking, behind everything */}
      {webglSupported === true && !webglError && (
        <div className="absolute inset-0" style={{ zIndex: 0, pointerEvents: 'none' }} aria-hidden="true">
          <ErrorBoundary fallback={null} onError={() => setWebglError(true)}>
            <Suspense fallback={null}>
              <HeroCanvas />
            </Suspense>
          </ErrorBoundary>
        </div>
      )}
      
      {/* Content - ALWAYS visible, high z-index */}
      <HeroContent />
      
      {/* Noise overlay */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true" style={{
        zIndex: 10,
        opacity: 0.02,
        backgroundImage: "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E\")"
      }} />
    </section>
  )
}

export default Hero