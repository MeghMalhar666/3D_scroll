'use client'

import { useRef, useEffect } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

const vertexShader = `
  varying vec3 vWorldPosition;
  varying vec2 vUv;
  
  void main() {
    vUv = uv;
    vec4 worldPos = modelMatrix * vec4(position, 1.0);
    vWorldPosition = worldPos.xyz;
    gl_Position = projectionMatrix * viewMatrix * worldPos;
  }
`

const fragmentShader = `
  uniform float uTime;
  uniform vec3 uColor1;
  uniform vec3 uColor2;
  uniform vec3 uCameraPosition;
  
  varying vec3 vWorldPosition;
  varying vec2 vUv;
  
  // Volumetric noise
  float noise(vec3 p) {
    vec3 i = floor(p);
    vec3 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    
    float a = dot(i, vec3(1.0, 57.0, 113.0));
    float b = dot(i + vec3(1.0), vec3(1.0, 57.0, 113.0));
    float c = dot(i + vec3(0.0, 1.0, 0.0), vec3(1.0, 57.0, 113.0));
    float d = dot(i + vec3(1.0, 1.0, 0.0), vec3(1.0, 57.0, 113.0));
    float e = dot(i + vec3(0.0, 0.0, 1.0), vec3(1.0, 57.0, 113.0));
    float g = dot(i + vec3(1.0, 0.0, 1.0), vec3(1.0, 57.0, 113.0));
    float h = dot(i + vec3(0.0, 1.0, 1.0), vec3(1.0, 57.0, 113.0));
    float j = dot(i + vec3(1.0, 1.0, 1.0), vec3(1.0, 57.0, 113.0));
    
    float n0 = fract(sin(a) * 43758.5453);
    float n1 = fract(sin(b) * 43758.5453);
    float n2 = fract(sin(c) * 43758.5453);
    float n3 = fract(sin(d) * 43758.5453);
    float n4 = fract(sin(e) * 43758.5453);
    float n5 = fract(sin(g) * 43758.5453);
    float n6 = fract(sin(h) * 43758.5453);
    float n7 = fract(sin(j) * 43758.5453);
    
    return mix(
      mix(mix(n0, n1, f.x), mix(n2, n3, f.x), f.y),
      mix(mix(n4, n5, f.x), mix(n6, n7, f.x), f.y),
      f.z
    );
  }
  
  float fbm(vec3 p) {
    float value = 0.0;
    float amplitude = 0.5;
    for (int i = 0; i < 5; i++) {
      value += amplitude * noise(p);
      p *= 2.0;
      amplitude *= 0.5;
    }
    return value;
  }
  
  void main() {
    vec3 viewDir = normalize(vWorldPosition - uCameraPosition);
    
    // Distance-based fading
    float dist = length(vWorldPosition);
    float distFade = smoothstep(10.0, 2.5, dist);
    
    // Volumetric light beams - 3 beams at 120 degrees
    float beams = 0.0;
    for (int i = 0; i < 3; i++) {
      float angle = float(i) * 2.094;
      vec3 beamDir = vec3(sin(angle), 0.4, cos(angle));
      float beamAlign = dot(normalize(vWorldPosition), beamDir);
      beams += smoothstep(0.93, 0.985, beamAlign) * 0.25;
    }
    
    // Soft vertical shaft
    float shaft = smoothstep(0.96, 0.995, abs(vWorldPosition.y) / (length(vWorldPosition) + 0.001));
    
    // Noise-based volume
    vec3 noisePos = vWorldPosition * 0.25 + vec3(uTime * 0.015, uTime * 0.01, uTime * 0.012);
    float volNoise = fbm(noisePos);
    
    // Combine
    float density = (volNoise * 0.08 + beams * 0.35 + shaft * 0.15) * distFade;
    
    // Color gradient - green at center, fading to dark
    float heightFactor = smoothstep(-3.0, 4.0, vWorldPosition.y);
    vec3 color = mix(uColor1, uColor2, heightFactor);
    
    // Fresnel-like edge glow
    float fresnel = pow(1.0 - abs(dot(viewDir, normalize(vWorldPosition))), 1.5);
    density += fresnel * 0.04 * distFade;
    
    vec3 finalColor = color * density;
    
    gl_FragColor = vec4(finalColor, density * 0.5);
  }
`

export function VolumetricLights() {
  const meshRef = useRef<THREE.Mesh>(null)
  const materialRef = useRef<THREE.ShaderMaterial>(null)

  useEffect(() => {
    if (!meshRef.current) return

    const geometry = new THREE.SphereGeometry(7, 32, 32)
    geometry.scale(1, 1.6, 1)

    const material = new THREE.ShaderMaterial({
      vertexShader,
      fragmentShader,
      uniforms: {
        uTime: { value: 0 },
        uColor1: { value: new THREE.Color(0x76B900) },
        uColor2: { value: new THREE.Color(0x0A0A0A) },
        uCameraPosition: { value: new THREE.Vector3() }
      },
      transparent: true,
      side: THREE.BackSide,
      depthWrite: false,
      blending: THREE.AdditiveBlending
    })

    meshRef.current.geometry = geometry
    meshRef.current.material = material
    materialRef.current = material

    return () => {
      geometry.dispose()
      material.dispose()
    }
  }, [])

  useFrame((state) => {
    if (!materialRef.current) return
    materialRef.current.uniforms.uTime.value = state.clock.getElapsedTime()
    materialRef.current.uniforms.uCameraPosition.value.copy(state.camera.position)
  })

  return <mesh ref={meshRef} renderOrder={-1} />
}