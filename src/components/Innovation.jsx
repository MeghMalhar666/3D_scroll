'use client'

import { useRef, useEffect } from 'react'
import { motion } from 'framer-motion'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export default function Innovation() {
  const sectionRef = useRef(null)
  const contentRef = useRef(null)
  const visualRef = useRef(null)
  const lineRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Pin the section and animate
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: '+=400%',
          scrub: 1,
          pin: true,
          anticipatePin: 1
        }
      })

      // Content fade/scale
      tl.fromTo(contentRef.current, 
        { opacity: 1, y: 0, scale: 1 },
        { opacity: 0, y: -80, scale: 0.92, duration: 1 },
        0
      )
      .to(contentRef.current, { opacity: 0, duration: 0.5 }, 1)

      // Visual reveal
      .fromTo(visualRef.current,
        { opacity: 0, y: 100, scale: 1.15 },
        { opacity: 1, y: 0, scale: 1, duration: 1 },
        0
      )
      .to(visualRef.current,
        { y: -60, scale: 0.92, duration: 1 },
        1
      )
      .to(visualRef.current,
        { opacity: 0, y: -100, scale: 0.88, duration: 1 },
        2.5
      )

      // Green accent line
      gsap.fromTo(lineRef.current,
        { scaleX: 0, transformOrigin: 'left center' },
        {
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 65%',
            end: 'top 15%',
            scrub: 1
          },
          scaleX: 1,
          transformOrigin: 'left center'
        }
      )

      // Orbs animation
      gsap.to('.inno-orb', {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 0.5
        },
        y: (i) => -80 * (i + 1),
        x: (i) => (i % 2 === 0 ? 40 : -40),
        rotation: (i) => 180 * (i + 1),
        ease: 'none'
      })
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  return (
    <section 
      ref={sectionRef} 
      className="relative min-h-[100vh] section-padding"
      aria-labelledby="innovation-heading"
    >
      <div className="relative z-10 h-full flex items-center justify-center">
        <div ref={contentRef} className="text-center max-w-5xl mx-auto px-6">
          <div 
            ref={lineRef} 
            className="inno-accent w-32 h-px mx-auto mb-10" 
            style={{ background: 'linear-gradient(90deg, transparent, #76B900, transparent)' }} 
            aria-hidden="true" 
          />
          
          <p className="eyebrow">VISION</p>
          
          <h2 id="innovation-heading" className="heading-xl mb-10 leading-[1.02]">
            BUILDING<br />
            <span className="text-gradient-green">WHAT COMES NEXT.</span>
          </h2>
          
          <p className="body-xl text-silver/60 mb-16 max-w-3xl mx-auto leading-relaxed">
            From the metaverse to autonomous vehicles, from drug discovery to climate simulation — NVIDIA technologies are the foundation upon which the future is being built.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
            <button className="btn-primary"><span>Explore NVIDIA</span></button>
            <button className="btn-secondary"><span>Join the Journey</span></button>
          </div>
        </div>
      </div>

      <div ref={visualRef} className="absolute inset-0 flex items-center justify-center pointer-events-none" aria-hidden="true">
        <div className="relative w-full h-full">
          {/* Large central glow */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full" style={{
            background: 'radial-gradient(ellipse at center, rgba(118, 185, 0, 0.12) 0%, transparent 70%)',
            filter: 'blur(100px)',
            animation: 'pulse-soft 6s ease-in-out infinite'
          }} />
          
          {/* Concentric rings */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] border border-nvidia-green/10 rounded-full animate-spin-slow" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] border border-nvidia-green/05 rounded-full animate-spin-slow" style={{ animationDirection: 'reverse', animationDuration: '80s' }} />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] border border-nvidia-green/03 rounded-full animate-spin-slow" style={{ animationDuration: '100s' }} />
          
          {/* Central emblem silhouette */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-36" style={{
            background: 'linear-gradient(135deg, rgba(118, 185, 0, 0.18) 0%, transparent 100%)',
            borderRadius: '50% 50% 50% 50% / 60% 60% 40% 40%',
            filter: 'blur(4px)'
          }} />
          
          {/* Floating data orbs */}
          <div className="absolute inset-0" style={{ opacity: 0.5 }}>
            {[...Array(18)].map((_, i) => (
              <div
                key={i}
                className="inno-orb absolute w-2 h-2 rounded-full"
                style={{
                  background: '#76B900',
                  top: `${12 + Math.random() * 76}%`,
                  left: `${12 + Math.random() * 76}%`,
                  animation: `float-slow ${15 + Math.random() * 10}s ease-in-out infinite`,
                  animationDelay: `${Math.random() * 5}s`,
                  boxShadow: '0 0 20px #76B900, 0 0 40px #76B900'
                }}
              />
            ))}
          </div>
          
          {/* Subtle grid lines */}
          <div className="absolute inset-0" style={{ opacity: 0.02 }}>
            <svg width="100%" height="100%" viewBox="0 0 100 100" preserveAspectRatio="none">
              <defs>
                <pattern id="grid" width="10" height="10" patternUnits="userSpaceOnUse">
                  <path d="M 10 0 L 0 0 0 10" fill="none" stroke="#76B900" strokeWidth="0.3"/>
                </pattern>
              </defs>
              <rect width="100" height="100" fill="url(#grid)" />
            </svg>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes float-slow {
          0%, 100% { transform: translateY(0) translateX(0); }
          33% { transform: translateY(-20px) translateX(10px); }
          66% { transform: translateY(10px) translateX(-15px); }
        }
        @keyframes pulse-soft {
          0%, 100% { opacity: 0.6; }
          50% { opacity: 1; }
        }
        @keyframes spin-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}</style>
    </section>
  )
}