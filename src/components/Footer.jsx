'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'

const footerLinks = {
  Products: [
    'GeForce RTX',
    'NVIDIA RTX',
    'NVIDIA AI',
    'NVIDIA Omniverse',
    'Data Center',
    'Networking',
    'Embedded Systems'
  ],
  Solutions: [
    'AI & Deep Learning',
    'High Performance Computing',
    'Gaming',
    'Professional Visualization',
    'Autonomous Vehicles',
    'Robotics',
    'Data Science'
  ],
  Company: [
    'About NVIDIA',
    'Leadership',
    'Investors',
    'Careers',
    'Newsroom',
    'Corporate Responsibility',
    'Contact Us'
  ],
  Support: [
    'Drivers',
    'Documentation',
    'Training',
    'Forums',
    'Developer Program',
    'Partner Network',
    'System Requirements'
  ]
}

const socialLinks = [
  { name: 'Twitter', href: 'https://twitter.com/nvidia', icon: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z" />
    </svg>
  )},
  { name: 'LinkedIn', href: 'https://linkedin.com/company/nvidia', icon: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect x="2" y="9" width="4" height="12" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  )},
  { name: 'YouTube', href: 'https://youtube.com/nvidia', icon: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z" />
      <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02" />
    </svg>
  )},
  { name: 'Instagram', href: 'https://instagram.com/nvidia', icon: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </svg>
  )},
  { name: 'GitHub', href: 'https://github.com/nvidia', icon: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" />
    </svg>
  )}
]

export default function Footer() {
  const [hoveredSocial, setHoveredSocial] = useState(null)

  return (
    <footer className="relative border-t border-white/5" role="contentinfo">
      <div className="section-padding py-16 md:py-24 xl:py-28">
        <div className="container-max">
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8 md:gap-12 mb-16 xl:mb-20">
            <div className="lg:col-span-1">
              <div className="w-12 h-12 rounded-2xl flex items-center justify-center mb-7" style={{ background: 'linear-gradient(135deg, #76B900 0%, #5A8C00 100%)' }}>
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#0A0A0A" strokeWidth="2.5" aria-hidden="true">
                  <ellipse cx="12" cy="12" rx="10" ry="6" />
                  <path d="M8 12l2 2 4-4" />
                </svg>
              </div>
              <p className="body-sm text-silver/45 leading-relaxed mb-8 max-w-xs">
                Accelerating the world&apos;s most ambitious ideas through accelerated computing and AI.
              </p>
              <div className="flex gap-3" role="list" aria-label="Social media links">
                {socialLinks.map((social) => (
                  <a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.name}
                    className="w-11 h-11 rounded-xl flex items-center justify-center transition-all duration-400 ease-[cubic-bezier(0.25,0.46,0.45,0.94)] group"
                    style={{ background: 'rgba(192, 192, 192, 0.04)', border: '1px solid rgba(192, 192, 192, 0.08)' }}
                    onMouseEnter={() => setHoveredSocial(social.name)}
                    onMouseLeave={() => setHoveredSocial(null)}
                  >
                    <motion.div
                      animate={{ scale: hoveredSocial === social.name ? 1.15 : 1 }}
                      transition={{ type: 'spring', stiffness: 400, damping: 17 }}
                    >
                      {social.icon}
                    </motion.div>
                  </a>
                ))}
              </div>
            </div>

            {Object.entries(footerLinks).map(([category, links]) => (
              <nav key={category} aria-label={category}>
                <h4 className="font-display text-sm font-semibold tracking-[0.15em] uppercase mb-5 text-white">{category}</h4>
                <ul className="space-y-3.5" role="list">
                  {links.map((link) => (
                    <li key={link}>
                      <motion.a
                        href="#"
                        className="text-silver/55 hover:text-nvidia-green transition-colors duration-300 body-sm"
                        initial={{ x: -10, opacity: 0 }}
                        animate={{ x: 0, opacity: 1 }}
                        transition={{ delay: 0.1, duration: 0.4 }}
                      >
                        {link}
                      </motion.a>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>

          <div className="pt-10 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="flex items-center gap-4 text-sm text-silver/40">
              <span>© 2024 NVIDIA Corporation. All rights reserved.</span>
            </div>
            <div className="flex items-center gap-8 text-sm text-silver/40">
              <motion.a
                href="#"
                className="hover:text-nvidia-green transition-colors duration-300"
                whileHover={{ x: 4 }}
              >
                Privacy Policy
              </motion.a>
              <motion.a
                href="#"
                className="hover:text-nvidia-green transition-colors duration-300"
                whileHover={{ x: 4 }}
              >
                Terms of Use
              </motion.a>
              <motion.a
                href="#"
                className="hover:text-nvidia-green transition-colors duration-300"
                whileHover={{ x: 4 }}
              >
                Cookie Policy
              </motion.a>
              <motion.a
                href="#"
                className="hover:text-nvidia-green transition-colors duration-300"
                whileHover={{ x: 4 }}
              >
                Legal
              </motion.a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}