'use client'

import { useRef, useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const ecosystemItems = [
  {
    id: 'geforce',
    name: 'GeForce RTX',
    tagline: 'Ultimate Gaming & Creating',
    description: 'Experience the fastest GPUs for gamers and creators, powered by AI and ray tracing.',
    color: '#76B900',
    icon: (
      <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
        <polygon points="21 12.73 7 18.54 7 6.92 21 12.73" />
        <path d="M13.5 7.5l6 6-6 6" />
      </svg>
    ),
    stats: ['4000+ Games', 'RTX ON', 'DLSS 3.5', 'Reflex'],
    gradient: 'linear-gradient(135deg, rgba(118, 185, 0, 0.08) 0%, transparent 70%)'
  },
  {
    id: 'ai',
    name: 'NVIDIA AI',
    tagline: 'The AI Computing Platform',
    description: 'End-to-end platform for training and deploying AI at scale across cloud, data center, and edge.',
    color: '#00D4FF',
    icon: (
      <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
        <path d="M12 2a2 2 0 0 1 2 2c0 .74-.4 1.39-1 1.73V7h1a7 7 0 0 1 7 7h1a1 1 0 0 1 1 1v3a1 1 0 0 1-1 1h-1v1a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-1H2a1 1 0 0 1-1-1v-3a1 1 0 0 1 1-1h1a7 7 0 0 1 7-7h1V5.73A2 2 0 0 1 12 2z" />
        <path d="M8 14h8" />
        <path d="M12 10v4" />
      </svg>
    ),
    stats: ['LLM Training', 'Inference', 'AI Enterprise', 'NeMo Framework'],
    gradient: 'linear-gradient(135deg, rgba(0, 212, 255, 0.08) 0%, transparent 70%)'
  },
  {
    id: 'omniverse',
    name: 'NVIDIA Omniverse',
    tagline: 'Open Platform for 3D Workflows',
    description: 'Connect, collaborate, and simulate physically accurate virtual worlds in real-time.',
    color: '#FF6B35',
    icon: (
      <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
        <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
        <polyline points="3.27 6.96 12 12.01 20.73 6.96" />
        <line x1="12" y1="22.08" x2="12" y2="12" />
      </svg>
    ),
    stats: ['Universal USD', 'Real-time Sim', 'Digital Twins', 'Cloud Streaming'],
    gradient: 'linear-gradient(135deg, rgba(255, 107, 53, 0.08) 0%, transparent 70%)'
  },
  {
    id: 'robotics',
    name: 'NVIDIA Robotics',
    tagline: 'AI-Powered Autonomous Machines',
    description: 'From simulation to deployment, the complete stack for intelligent robots.',
    color: '#9B59B6',
    icon: (
      <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
        <rect x="2" y="6" width="20" height="12" rx="2" />
        <path d="M6 6v12M18 6v12" />
        <circle cx="12" cy="16" r="2" />
        <path d="M12 18v4M8 18v4M16 18v4" />
      </svg>
    ),
    stats: ['Isaac Sim', 'Jetson Orin', 'Isaac ROS', 'Reinforcement Learning'],
    gradient: 'linear-gradient(135deg, rgba(155, 89, 182, 0.08) 0%, transparent 70%)'
  },
  {
    id: 'datacenter',
    name: 'NVIDIA Data Center',
    tagline: 'Accelerated Infrastructure',
    description: 'The world\'s most advanced platform for AI, HPC, and graphics workloads.',
    color: '#E74C3C',
    icon: (
      <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
        <rect x="2" y="3" width="20" height="14" rx="2" />
        <path d="M8 21h8M12 17v4" />
        <line x1="2" y1="9" x2="22" y2="9" />
        <line x1="6" y1="17" x2="6.01" y2="17" />
        <line x1="10" y1="17" x2="10.01" y2="17" />
        <line x1="14" y1="17" x2="14.01" y2="17" />
        <line x1="18" y1="17" x2="18.01" y2="17" />
      </svg>
    ),
    stats: ['H100/H200', 'NVLink', 'Grace CPU', 'BlueField DPU'],
    gradient: 'linear-gradient(135deg, rgba(231, 76, 60, 0.08) 0%, transparent 70%)'
  }
]

function EcosystemCard({ item, index }) {
  const cardRef = useRef(null)
  const [isHovered, setIsHovered] = useState(false)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(cardRef.current, {
        scrollTrigger: {
          trigger: cardRef.current,
          start: 'top 90%',
          toggleActions: 'play none none reverse'
        },
        y: 50,
        opacity: 0,
        duration: 0.9,
        ease: 'power3.out',
        delay: index * 0.06
      })
    }, cardRef)
    return () => ctx.revert()
  }, [index])

  return (
    <motion.div
      ref={cardRef}
      className="glass-card relative overflow-hidden transition-all duration-500"
      style={{
        borderColor: `rgba(${parseInt(item.color.slice(1, 3), 16)}, ${parseInt(item.color.slice(3, 5), 16)}, ${parseInt(item.color.slice(5, 7), 16)}, 0.12)`
      }}
      whileHover={{ 
        y: -14,
        boxShadow: `0 50px 100px -30px rgba(${parseInt(item.color.slice(1, 3), 16)}, ${parseInt(item.color.slice(3, 5), 16)}, ${parseInt(item.color.slice(5, 7), 16)}, 0.3)`,
        borderColor: `${item.color}50`,
        transition: { duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="absolute inset-0" aria-hidden="true">
        <div
          className="absolute inset-0 opacity-0 transition-opacity duration-700"
          style={{ background: item.gradient, transform: isHovered ? 'scale(1.2)' : 'scale(0.8)' }}
        />
      </div>
      
      <div className="relative z-10 p-8 md:p-10 h-full flex flex-col">
        <div
          className="w-14 h-14 rounded-2xl flex items-center justify-center mb-7 transition-all duration-500"
          style={{
            background: `linear-gradient(135deg, ${item.color}18 0%, ${item.color}08 100%)`,
            border: `1px solid ${item.color}25`,
            transform: isHovered ? 'scale(1.15) rotate(4deg)' : 'scale(1)'
          }}
        >
          {item.icon}
        </div>
        
        <p className="text-xs font-semibold tracking-[0.2em] uppercase mb-3 transition-colors duration-300" style={{ color: item.color }}>
          {item.tagline}
        </p>
        
        <h3 className="heading-md mb-5 font-display flex-1">{item.name}</h3>
        
        <p className="body-md text-silver/65 mb-10 leading-relaxed flex-1">{item.description}</p>
        
        <div className="flex flex-wrap gap-2.5 mb-8" role="list" aria-label={`${item.name} capabilities`}>
          {item.stats.map((stat, i) => (
            <span
              key={stat}
              className="px-4 py-2 text-xs font-medium rounded-xl transition-all duration-300"
              style={{
                background: `${item.color}15`,
                color: item.color,
                border: `1px solid ${item.color}25`,
                transform: isHovered ? 'translateY(-3px)' : 'translateY(0)',
                boxShadow: isHovered ? `0 12px 30px -8px ${item.color}40` : 'none'
              }}
            >
              {stat}
            </span>
          ))}
        </div>
        
        <div className="mt-auto pt-8 border-t border-white/5 flex items-center gap-4 text-sm font-semibold" style={{ color: item.color }}>
          <span>Explore {item.name}</span>
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="transition-transform duration-300" aria-hidden="true">
            <path d="M5 12h14M12 5l7 7-7 7" />
          </svg>
        </div>
      </div>
    </motion.div>
  )
}

export default function Ecosystem() {
  const sectionRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.eco-header > *', {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
          toggleActions: 'play none none reverse'
        },
        y: 50,
        opacity: 0,
        duration: 1,
        stagger: 0.1,
        ease: 'power3.out'
      })
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  return (
    <section 
      id="ecosystem" 
      ref={sectionRef} 
      className="relative py-24 md:py-32 lg:py-40 xl:py-48 section-padding"
      aria-labelledby="ecosystem-heading"
    >
      <div className="container-max">
        <div className="eco-header text-center max-w-4xl mx-auto mb-16 md:mb-24 xl:mb-28">
          <p className="eyebrow">ECOSYSTEM</p>
          <h2 id="ecosystem-heading" className="heading-lg mb-8">
            The NVIDIA<br />
            <span className="text-gradient">Ecosystem.</span>
          </h2>
          <p className="body-xl text-silver/55 max-w-2xl mx-auto">
            Five interconnected platforms accelerating innovation across every domain.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 xl:gap-10">
          {ecosystemItems.map((item, index) => (
            <EcosystemCard key={item.id} item={item} index={index} />
          ))}
        </div>
      </div>
    </section>
  )
}