'use client'

import { useRef, useEffect } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Sphere, MeshDistortMaterial } from '@react-three/drei'
import * as THREE from 'three'

const AnimatedSphere = ({ position, color, speed }: { 
  position: [number, number, number]
  color: string
  speed: number 
}) => {
  const meshRef = useRef<THREE.Mesh>(null)

  useFrame((state) => {
    if (!meshRef.current) return
    
    const time = state.clock.getElapsedTime() * speed
    meshRef.current.position.y = position[1] + Math.sin(time) * 0.5
    meshRef.current.position.x = position[0] + Math.cos(time * 0.5) * 0.3
    meshRef.current.rotation.y = time * 0.2
    meshRef.current.rotation.x = time * 0.1
  })

  return (
    <Sphere ref={meshRef} args={[1, 64, 64]} position={position}>
      <MeshDistortMaterial
        color={color}
        attach="material"
        distort={0.4}
        speed={2}
        roughness={0.2}
        metalness={0.8}
        transparent
        opacity={0.6}
      />
    </Sphere>
  )
}

const Scene = () => {
  return (
    <>
      <ambientLight intensity={0.5} />
      <pointLight position={[10, 10, 10]} intensity={1} />
      <pointLight position={[-10, -10, -10]} intensity={0.5} color="#5E5CE6" />
      
      <AnimatedSphere position={[-2, 0, -2]} color="#007AFF" speed={0.5} />
      <AnimatedSphere position={[2, -1, -1]} color="#5E5CE6" speed={0.7} />
      <AnimatedSphere position={[0, 1, -3]} color="#5AC8FA" speed={0.6} />
    </>
  )
}

export const LiquidBackground = () => {
  return (
    <div className="fixed inset-0 -z-10 opacity-30">
      <Canvas
        camera={{ position: [0, 0, 5], fov: 75 }}
        gl={{ alpha: true, antialias: true }}
      >
        <Scene />
      </Canvas>
      
      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-dark-900 via-dark-900/50 to-dark-900" />
    </div>
  )
}
