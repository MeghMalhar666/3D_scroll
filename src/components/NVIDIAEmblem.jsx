'use client'

import { useRef, useEffect, useMemo } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'

// NVIDIA eye emblem geometry - precise, geometric, iconic
function createEmblemGeometry(scale = 1) {
  const shape = new THREE.Shape()
  const w = 2.6
  const h = 1.3

  // Exact NVIDIA lens silhouette - sharp, geometric corners
  shape.moveTo(0, -h * 0.5)
  shape.bezierCurveTo(
    w * 0.38, -h * 0.52,
    w * 0.5, -h * 0.15,
    w * 0.5, 0
  )
  shape.bezierCurveTo(
    w * 0.5, h * 0.15,
    w * 0.38, h * 0.52,
    0, h * 0.5
  )
  shape.bezierCurveTo(
    -w * 0.38, h * 0.52,
    -w * 0.5, h * 0.15,
    -w * 0.5, 0
  )
  shape.bezierCurveTo(
    -w * 0.5, -h * 0.15,
    -w * 0.38, -h * 0.52,
    0, -h * 0.5
  )

  const geometry = new THREE.ExtrudeGeometry(shape, {
    depth: 0.45,
    bevelEnabled: true,
    bevelSegments: 24,
    bevelSize: 0.11,
    bevelThickness: 0.11,
    curveSegments: 64,
  })

  geometry.center()
  geometry.computeVertexNormals()
  geometry.scale(scale, scale, scale)
  return geometry
}

// Inner refractive shell
function createInnerShellGeometry() {
  const shape = new THREE.Shape()
  const w = 1.85
  const h = 0.88

  shape.moveTo(0, -h * 0.5)
  shape.bezierCurveTo(
    w * 0.38, -h * 0.52,
    w * 0.5, -h * 0.15,
    w * 0.5, 0
  )
  shape.bezierCurveTo(
    w * 0.5, h * 0.15,
    w * 0.38, h * 0.52,
    0, h * 0.5
  )
  shape.bezierCurveTo(
    -w * 0.38, h * 0.52,
    -w * 0.5, h * 0.15,
    -w * 0.5, 0
  )
  shape.bezierCurveTo(
    -w * 0.5, -h * 0.15,
    -w * 0.38, -h * 0.52,
    0, -h * 0.5
  )

  const geometry = new THREE.ExtrudeGeometry(shape, {
    depth: 0.32,
    bevelEnabled: true,
    bevelSegments: 16,
    bevelSize: 0.06,
    bevelThickness: 0.06,
    curveSegments: 48,
  })
  geometry.center()
  geometry.computeVertexNormals()
  return geometry
}

// Emissive core - the "engine" inside
function createCoreGeometry() {
  const shape = new THREE.Shape()
  const w = 1.15
  const h = 0.52

  shape.moveTo(0, -h)
  shape.bezierCurveTo(w, -h, w, h, 0, h)
  shape.bezierCurveTo(-w, h, -w, -h, 0, -h)

  const geometry = new THREE.ExtrudeGeometry(shape, {
    depth: 0.14,
    bevelEnabled: true,
    bevelSegments: 10,
    bevelSize: 0.035,
    bevelThickness: 0.035,
    curveSegments: 40,
  })
  geometry.center()
  geometry.computeVertexNormals()
  return geometry
}

// Subtle edge highlight ring
function createRimGeometry() {
  const shape = new THREE.Shape()
  const w = 2.75
  const h = 1.42

  shape.moveTo(0, -h * 0.5)
  shape.bezierCurveTo(
    w * 0.38, -h * 0.52,
    w * 0.5, -h * 0.15,
    w * 0.5, 0
  )
  shape.bezierCurveTo(
    w * 0.5, h * 0.15,
    w * 0.38, h * 0.52,
    0, h * 0.5
  )
  shape.bezierCurveTo(
    -w * 0.38, h * 0.52,
    -w * 0.5, h * 0.15,
    -w * 0.5, 0
  )
  shape.bezierCurveTo(
    -w * 0.5, -h * 0.15,
    -w * 0.38, -h * 0.52,
    0, -h * 0.5
  )

  const geometry = new THREE.ExtrudeGeometry(shape, {
    depth: 0.025,
    bevelEnabled: true,
    bevelSegments: 12,
    bevelSize: 0.015,
    bevelThickness: 0.015,
    curveSegments: 64,
  })
  geometry.center()
  geometry.computeVertexNormals()
  return geometry
}

export default function NVIDIAEmblem() {
  const groupRef = useRef(null)
  const outerRef = useRef(null)
  const innerRef = useRef(null)
  const coreRef = useRef(null)
  const rimRef = useRef(null)

  const cursorRef = useRef({ x: 0, y: 0 })
  const targetRef = useRef({ x: 0, y: 0 })
  const currentRef = useRef({ x: 0, y: 0 })
  const velocityRef = useRef({ x: 0, y: 0 })
  const lastMoveRef = useRef(Date.now())
  const isMobileRef = useRef(false)

  const { outerGeo, innerGeo, coreGeo, rimGeo } = useMemo(() => ({
    outerGeo: createEmblemGeometry(1),
    innerGeo: createInnerShellGeometry(),
    coreGeo: createCoreGeometry(),
    rimGeo: createRimGeometry(),
  }), [])

  useEffect(() => {
    return () => {
      outerGeo.dispose()
      innerGeo.dispose()
      coreGeo.dispose()
      rimGeo.dispose()
    }
  }, [outerGeo, innerGeo, coreGeo, rimGeo])

  useEffect(() => {
    isMobileRef.current = window.innerWidth < 768

    const onPointerMove = (e) => {
      const clientX = e.touches ? e.touches[0].clientX : e.clientX
      const clientY = e.touches ? e.touches[0].clientY : e.clientY
      const x = (clientX / window.innerWidth) * 2 - 1
      const y = -(clientY / window.innerHeight) * 2 + 1
      cursorRef.current = { x, y }
      lastMoveRef.current = Date.now()
    }

    window.addEventListener('mousemove', onPointerMove, { passive: true })
    window.addEventListener('touchmove', onPointerMove, { passive: true })
    return () => {
      window.removeEventListener('mousemove', onPointerMove)
      window.removeEventListener('touchmove', onPointerMove)
    }
  }, [])

  useFrame((state, delta) => {
    if (!groupRef.current || !outerRef.current) return

    const t = state.clock.getElapsedTime()
    const maxRot = isMobileRef.current ? 0.1 : 0.28

    targetRef.current.x = -cursorRef.current.y * maxRot * 0.65
    targetRef.current.y = cursorRef.current.x * maxRot

    const stiffness = 2.8
    const damping = 0.78
    const dt = Math.min(delta, 0.05)

    velocityRef.current.x += (targetRef.current.x - currentRef.current.x) * stiffness * dt
    velocityRef.current.y += (targetRef.current.y - currentRef.current.y) * stiffness * dt
    velocityRef.current.x *= Math.pow(damping, dt * 60)
    velocityRef.current.y *= Math.pow(damping, dt * 60)
    currentRef.current.x += velocityRef.current.x * dt * 60
    currentRef.current.y += velocityRef.current.y * dt * 60

    // Apply rotation + subtle idle drift
    const idleX = Math.sin(t * 0.38) * 0.025
    const idleY = Math.cos(t * 0.31) * 0.035

    groupRef.current.rotation.x = currentRef.current.x + idleX
    groupRef.current.rotation.y = currentRef.current.y + idleY
    groupRef.current.rotation.z = Math.sin(t * 0.22) * 0.015

    // Hover bob
    groupRef.current.position.y = Math.sin(t * 0.6) * 0.05

    // Core slow spin
    if (coreRef.current) {
      coreRef.current.rotation.z = t * 0.12
    }

    // Core pulse intensity
    if (coreRef.current && coreRef.current.material) {
      const pulse = 0.65 + Math.sin(t * 1.8) * 0.35
      coreRef.current.material.emissiveIntensity = 2.5 + pulse * 2.5
    }

    // Rim subtle pulse
    if (rimRef.current && rimRef.current.material) {
      const rimPulse = 0.85 + Math.sin(t * 2.2) * 0.15
      rimRef.current.material.emissiveIntensity = 0.8 * rimPulse
    }
  })

  return (
    <group ref={groupRef}>
      {/* Outer rim - catches light, defines silhouette */}
      <mesh ref={rimRef} geometry={rimGeo}>
        <meshPhysicalMaterial
          color="#76B900"
          metalness={0.9}
          roughness={0.1}
          emissive="#76B900"
          emissiveIntensity={0.8}
          clearcoat={1}
          clearcoatRoughness={0}
          toneMapped={false}
        />
      </mesh>

      {/* Outer glass shell - premium PBR glass */}
      <mesh ref={outerRef} geometry={outerGeo} castShadow>
        <meshPhysicalMaterial
          color="#88d4b8"
          metalness={0}
          roughness={0.03}
          transmission={1}
          thickness={1.8}
          ior={1.52}
          clearcoat={1}
          clearcoatRoughness={0.02}
          envMapIntensity={2.2}
          attenuationColor="#76B900"
          attenuationDistance={2.5}
          specularIntensity={1.2}
          specularColor="#ffffff"
          transparent
          opacity={1}
        />
      </mesh>

      {/* Inner refractive shell - adds depth & green hue */}
      <mesh ref={innerRef} geometry={innerGeo}>
        <meshPhysicalMaterial
          color="#76B900"
          metalness={0.05}
          roughness={0.08}
          transmission={0.92}
          thickness={1.1}
          ior={1.45}
          clearcoat={1}
          clearcoatRoughness={0.05}
          envMapIntensity={1.6}
          transparent
          opacity={0.65}
        />
      </mesh>

      {/* Emissive green core - the glowing engine */}
      <mesh ref={coreRef} geometry={coreGeo} position={[0, 0, 0]}>
        <meshStandardMaterial
          color="#76B900"
          emissive="#76B900"
          emissiveIntensity={3.5}
          metalness={0.2}
          roughness={0.25}
          toneMapped={false}
        />
      </mesh>
    </group>
  )
}