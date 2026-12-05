'use client'

import { useEffect } from 'react'
import { gsap } from 'gsap'

export function GradientOrbs() {
  useEffect(() => {
    const orbs = [
      {
        id: 'orb-1',
        width: '700px',
        height: '700px',
        top: '-250px',
        right: '-250px',
        background: 'radial-gradient(ellipse at center, rgba(118, 185, 0, 0.1) 0%, transparent 65%)',
      },
      {
        id: 'orb-2',
        width: '500px',
        height: '500px',
        bottom: '-150px',
        left: '-150px',
        background: 'radial-gradient(ellipse at center, rgba(118, 185, 0, 0.06) 0%, transparent 60%)',
      },
      {
        id: 'orb-3',
        width: '400px',
        height: '400px',
        top: '50%',
        left: '50%',
        transform: 'translate(-50%, -50%)',
        background: 'radial-gradient(ellipse at center, rgba(192, 192, 192, 0.03) 0%, transparent 70%)',
      },
      {
        id: 'orb-4',
        width: '300px',
        height: '300px',
        top: '20%',
        left: '10%',
        background: 'radial-gradient(ellipse at center, rgba(0, 212, 255, 0.04) 0%, transparent 60%)',
      },
      {
        id: 'orb-5',
        width: '350px',
        height: '350px',
        bottom: '20%',
        right: '10%',
        background: 'radial-gradient(ellipse at center, rgba(255, 107, 53, 0.04) 0%, transparent 60%)',
      }
    ]

    const elements = orbs.map(orb => {
      const el = document.createElement('div')
      el.id = orb.id
      el.className = 'gradient-orb'
      el.style.cssText = `
        position: fixed;
        border-radius: 50%;
        filter: blur(160px);
        pointer-events: none;
        z-index: -1;
        width: ${orb.width};
        height: ${orb.height};
        ${orb.top !== undefined ? `top: ${orb.top};` : ''}
        ${orb.bottom !== undefined ? `bottom: ${orb.bottom};` : ''}
        ${orb.left !== undefined ? `left: ${orb.left};` : ''}
        ${orb.right !== undefined ? `right: ${orb.right};` : ''}
        ${orb.transform ? `transform: ${orb.transform};` : ''}
        background: ${orb.background};
        opacity: 0;
      `
      document.body.appendChild(el)
      return el
    })

    gsap.to(elements, {
      opacity: 1,
      duration: 2.5,
      stagger: 0.25,
      ease: 'power2.out'
    })

    // Subtle floating animation
    elements.forEach((el, i) => {
      gsap.to(el, {
        x: `+=${30 * (i + 1)}`,
        y: `+=${20 * (i + 1)}`,
        rotation: `+=${8 * (i + 1)}`,
        duration: 25 + i * 8,
        ease: 'none',
        repeat: -1,
        yoyo: true
      })
    })

    return () => {
      elements.forEach(el => {
        gsap.killTweensOf(el)
        el.remove()
      })
    }
  }, [])

  return null
}