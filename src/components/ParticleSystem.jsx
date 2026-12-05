'use client'

import { useRef, useEffect } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

const PARTICLE_COUNT = 600

const vertexShader = `
  attribute float aSize;
  attribute float aOpacity;
  attribute vec3 aColor;
  attribute float aPhase;
  varying float vOpacity;
  varying vec3 vColor;
  
  void main() {
    vOpacity = aOpacity;
    vColor = aColor;
    vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
    gl_PointSize = aSize * (200.0 / -mvPosition.z);
    gl_Position = projectionMatrix * mvPosition;
  }
`

const fragmentShader = `
  varying float vOpacity;
  varying vec3 vColor;
  
  void main() {
    float dist = length(gl_PointCoord - vec2(0.5));
    float alpha = smoothstep(0.5, 0.05, dist) * vOpacity;
    gl_FragColor = vec4(vColor, alpha);
  }
`

export function ParticleSystem() {
  const pointsRef = useRef<THREE.Points>(null)
  const geometryRef = useRef<THREE.BufferGeometry>(null)
  const materialRef = useRef<THREE.ShaderMaterial>(null)
  const positionsRef = useRef<Float32Array>(null)
  const velocitiesRef = useRef<Float32Array>(null)
  const sizesRef = useRef<Float32Array>(null)
  const opacitiesRef = useRef<Float32Array>(null)
  const colorsRef = useRef<Float32Array>(null)
  const phasesRef = useRef<Float32Array>(null)

  useEffect(() => {
    if (!pointsRef.current) return

    const geometry = new THREE.BufferGeometry()
    const positions = new Float32Array(PARTICLE_COUNT * 3)
    const velocities = new Float32Array(PARTICLE_COUNT * 3)
    const sizes = new Float32Array(PARTICLE_COUNT)
    const opacities = new Float32Array(PARTICLE_COUNT)
    const colors = new Float32Array(PARTICLE_COUNT * 3)
    const phases = new Float32Array(PARTICLE_COUNT)

    const greenColor = new THREE.Color(0x76B900)
    const silverColor = new THREE.Color(0xC0C0C0)
    const whiteColor = new THREE.Color(0xFFFFFF)
    const goldColor = new THREE.Color(0xF0C800)

    for (let i = 0; i < PARTICLE_COUNT; i++) {
      // Distribute in a torus-like volume around the emblem
      const radius = 1.5 + Math.random() * 3.5
      const theta = Math.random() * Math.PI * 2
      const phi = Math.acos(2 * Math.random() - 1)
      
      positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta)
      positions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta) - 0.3
      positions[i * 3 + 2] = radius * Math.cos(phi)

      // Orbital velocities - coherent motion
      const orbitalSpeed = 0.00015 + Math.random() * 0.00025
      const tangent = new THREE.Vector3(
        -positions[i * 3 + 2],
        0,
        positions[i * 3]
      ).normalize()
      
      velocities[i * 3] = tangent.x * orbitalSpeed
      velocities[i * 3 + 1] = (Math.random() - 0.5) * 0.0001
      velocities[i * 3 + 2] = tangent.z * orbitalSpeed

      sizes[i] = 0.4 + Math.random() * 1.2
      
      opacities[i] = 0.08 + Math.random() * 0.35

      phases[i] = Math.random() * Math.PI * 2

      // Color variation with gold accent
      const colorChoice = Math.random()
      let color
      if (colorChoice < 0.35) {
        color = greenColor.clone().lerp(whiteColor, Math.random() * 0.25)
      } else if (colorChoice < 0.6) {
        color = silverColor.clone().lerp(whiteColor, Math.random() * 0.4)
      } else if (colorChoice < 0.85) {
        color = whiteColor.clone()
      } else {
        color = goldColor.clone().lerp(whiteColor, Math.random() * 0.3)
      }
      colors[i * 3] = color.r
      colors[i * 3 + 1] = color.g
      colors[i * 3 + 2] = color.b
    }

    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3))
    geometry.setAttribute('aSize', new THREE.BufferAttribute(sizes, 1))
    geometry.setAttribute('aOpacity', new THREE.BufferAttribute(opacities, 1))
    geometry.setAttribute('aColor', new THREE.BufferAttribute(colors, 3))
    geometry.setAttribute('aPhase', new THREE.BufferAttribute(phases, 1))

    const material = new THREE.ShaderMaterial({
      vertexShader,
      fragmentShader,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      vertexColors: true
    })

    pointsRef.current.geometry = geometry
    pointsRef.current.material = material

    geometryRef.current = geometry
    materialRef.current = material
    positionsRef.current = positions
    velocitiesRef.current = velocities
    sizesRef.current = sizes
    opacitiesRef.current = opacities
    colorsRef.current = colors
    phasesRef.current = phases

    return () => {
      geometry.dispose()
      material.dispose()
    }
  }, [])

  useFrame((state, delta) => {
    if (!pointsRef.current || !positionsRef.current || !velocitiesRef.current) return

    const positions = positionsRef.current
    const velocities = velocitiesRef.current
    const phases = phasesRef.current
    const time = state.clock.getElapsedTime()
    const dt = Math.min(delta, 0.05) * 60

    for (let i = 0; i < PARTICLE_COUNT; i++) {
      // Orbital motion
      positions[i * 3] += velocities[i * 3] * dt
      positions[i * 3 + 1] += velocities[i * 3 + 1] * dt
      positions[i * 3 + 2] += velocities[i * 3 + 2] * dt

      // Subtle vertical wave
      positions[i * 3 + 1] += Math.sin(time * 0.4 + phases[i]) * 0.00015 * dt

      // Gentle radial breathing
      const radius = Math.sqrt(positions[i * 3] ** 2 + positions[i * 3 + 2] ** 2)
      const targetRadius = 2.5 + Math.sin(time * 0.15 + phases[i]) * 1.5
      const radialForce = (targetRadius - radius) * 0.00008
      const radialDir = new THREE.Vector3(positions[i * 3], 0, positions[i * 3 + 2]).normalize()
      positions[i * 3] += radialDir.x * radialForce * dt
      positions[i * 3 + 2] += radialDir.z * radialForce * dt

      // Boundary - soft wrap
      if (radius > 6.5) {
        const newRadius = 1.5 + Math.random() * 2
        const theta = Math.random() * Math.PI * 2
        positions[i * 3] = newRadius * Math.cos(theta)
        positions[i * 3 + 2] = newRadius * Math.sin(theta)
        positions[i * 3 + 1] = newRadius * Math.sin(Math.acos(2 * Math.random() - 1)) * Math.sin(theta) - 0.3
      }
    }

    pointsRef.current.geometry.attributes.position.needsUpdate = true

    // Subtle global rotation
    pointsRef.current.rotation.y += delta * 0.015
    pointsRef.current.rotation.x = Math.sin(time * 0.08) * 0.02
  })

  return <points ref={pointsRef} />
}