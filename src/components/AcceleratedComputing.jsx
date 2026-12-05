'use client'

import { useRef, useEffect } from 'react'
import { motion } from 'framer-motion'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const cards = [
  {
    id: 'accelerated',
    title: 'Accelerated Computing',
    subtitle: 'Full-Stack Innovation',
    description: 'From the data center to the edge, NVIDIA accelerated computing platforms deliver unprecedented performance for every workload.',
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
        <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
      </svg>
    ),
    color: '#76B900',
    features: ['CUDA Parallel Computing', 'DGX Systems', 'NVLink / NVSwitch', 'Enterprise Software Stack'],
    gradient: 'linear-gradient(135deg, rgba(118, 185, 0, 0.08) 0%, transparent 70%)'
  },
  {
    id: 'ai',
    title: 'Artificial Intelligence',
    subtitle: 'The AI Computing Platform',
    description: 'Training and deploying the world\'s most advanced AI models at scale, powering breakthroughs across every industry.',
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
        <path d="M12 2a2 2 0 0 1 2 2c0 .74-.4 1.39-1 1.73V7h1a7 7 0 0 1 7 7h1a1 1 0 0 1 1 1v3a1 1 0 0 1-1 1h-1v1a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-1H2a1 1 0 0 1-1-1v-3a1 1 0 0 1 1-1h1a7 7 0 0 1 7-7h1V5.73A2 2 0 0 1 12 2z" />
        <path d="M8 14h8" />
        <path d="M12 10v4" />
      </svg>
    ),
    color: '#00D4FF',
    features: ['Generative AI / LLMs', 'AI Training & Inference', 'NVIDIA AI Enterprise', 'NeMo Framework'],
    gradient: 'linear-gradient(135deg, rgba(0, 212, 255, 0.08) 0%, transparent 70%)'
  },
  {
    id: 'graphics',
    title: 'High-Performance Graphics',
    subtitle: 'Visual Computing Leadership',
    description: 'Revolutionary ray tracing, AI-enhanced graphics, and simulation technologies defining the future of visual computing.',
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
        <rect x="2" y="3" width="20" height="14" rx="2" />
        <path d="M8 17h8M12 11v6" />
        <circle cx="8" cy="8" r="1.5" />
        <circle cx="16" cy="8" r="1.5" />
      </svg>
    ),
    color: '#FF6B35',
    features: ['RTX Ray Tracing', 'DLSS 3.5 Frame Gen', 'Omniverse Platform', 'Professional Visualization'],
    gradient: 'linear-gradient(135deg, rgba(255, 107, 53, 0.08) 0%, transparent 70%)'
  }
]

function InteractiveCard({ card, index }) {
  const cardRef = useRef(null)
  const [isHovered, setIsHovered] = useState(false)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(cardRef.current, {
        scrollTrigger: {
          trigger: cardRef.current,
          start: 'top 85%',
          end: 'bottom 20%',
          toggleActions: 'play none none reverse'
        },
        y: 60,
        opacity: 0,
        duration: 1,
        ease: 'power3.out',
        delay: index * 0.12
      })
    }, cardRef)
    return () => ctx.revert()
  }, [index])

  return (
    <motion.div
      ref={cardRef}
      className="glass-card relative overflow-hidden p-8 md:p-10 lg:p-12 card-hover"
      style={{
        borderColor: `rgba(${parseInt(card.color.slice(1, 3), 16)}, ${parseInt(card.color.slice(3, 5), 16)}, ${parseInt(card.color.slice(5, 7), 16)}, 0.15)`
      }}
      whileHover={{ 
        y: -12,
        boxShadow: `0 45px 90px -25px rgba(${parseInt(card.color.slice(1, 3), 16)}, ${parseInt(card.color.slice(3, 5), 16)}, ${parseInt(card.color.slice(5, 7), 16)}, 0.35)`,
        borderColor: card.color,
        transition: { duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] }
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="absolute inset-0" aria-hidden="true">
        <div
          className="absolute inset-0 opacity-0 transition-opacity duration-700"
          style={{
            background: card.gradient,
            transform: isHovered ? 'scale(1.15)' : 'scale(0.85)'
          }}
        />
      </div>
      
      <div className="relative z-10 h-full flex flex-col">
        <div
          className="w-16 h-16 rounded-2xl flex items-center justify-center mb-7 transition-all duration-500"
          style={{
            background: `linear-gradient(135deg, ${card.color}18 0%, ${card.color}08 100%)`,
            border: `1px solid ${card.color}30`,
            transform: isHovered ? 'scale(1.12) rotate(3deg)' : 'scale(1)'
          }}
        >
          {card.icon}
        </div>
        
        <p className="text-xs font-semibold tracking-[0.2em] uppercase mb-3" style={{ color: card.color }}>
          {card.subtitle}
        </p>
        
        <h3 className="heading-md mb-5 font-display">{card.title}</h3>
        
        <p className="body-md text-silver/65 mb-10 leading-relaxed flex-1">{card.description}</p>
        
        <ul className="space-y-4 mb-10" role="list">
          {card.features.map((feature, i) => (
            <li key={feature} className="flex items-center gap-4 text-silver/75 body-sm transition-all duration-300 group">
              <span
                className="w-2.5 h-2.5 rounded-full transition-all duration-300 flex-shrink-0"
                style={{
                  background: card.color,
                  opacity: isHovered ? 1 : 0.6,
                  transform: isHovered ? 'translateX(6px) scale(1.2)' : 'translateX(0) scale(1)'
                }}
              />
              {feature}
            </li>
          ))}
        </ul>
        
        <div className="mt-auto pt-8 border-t border-white/5 flex items-center gap-4 text-sm font-semibold" style={{ color: card.color }}>
          <span>Explore {card.title}</span>
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true">
            <path d="M5 12h14M12 5l7 7-7 7" />
          </svg>
        </div>
      </div>
    </motion.div>
  )
}

export default function AcceleratedComputing() {
  const sectionRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.accel-header > *', {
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
      id="accelerated" 
      ref={sectionRef} 
      className="relative py-24 md:py-32 lg:py-40 xl:py-48 section-padding"
      aria-labelledby="accelerated-heading"
    >
      <div className="container-max">
        <div className="accel-header text-center max-w-4xl mx-auto mb-16 md:mb-24 xl:mb-28">
          <p className="eyebrow">CORE PILLARS</p>
          <h2 id="accelerated-heading" className="heading-lg mb-8">
            A New Era of<br />
            <span className="text-gradient">Computing.</span>
          </h2>
          <p className="body-xl text-silver/55 max-w-2xl mx-auto">
            Three foundational technologies converging to transform every industry.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 xl:gap-10">
          {cards.map((card, index) => (
            <InteractiveCard key={card.id} card={card} index={index} />
          ))}
        </div>
      </div>
    </section>
  )
}