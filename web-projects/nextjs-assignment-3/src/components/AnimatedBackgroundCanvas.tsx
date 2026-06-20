"use client"

import { Canvas, useFrame } from "@react-three/fiber"
import { Points, PointMaterial } from "@react-three/drei"
import * as random from "maath/random"
import { useRef, useMemo } from "react"
import type * as THREE from "three"

function Stars() {
  const ref = useRef<THREE.Points>(null)
  const [sphere] = useMemo(() => {
    const sphere = random.inSphere(new Float32Array(5000), { radius: 1.5 })
    return [new Float32Array(sphere)]
  }, [])

  useFrame((state, delta) => {
    if (ref.current) {
      ref.current.rotation.x -= delta / 10
      ref.current.rotation.y -= delta / 15
    }
  })

  return (
    <group rotation={[0, 0, Math.PI / 4]}>
      <Points ref={ref} positions={sphere} stride={3} frustumCulled={false}>
        <PointMaterial transparent color="#00ff00" size={0.002} sizeAttenuation={true} depthWrite={false} />
      </Points>
    </group>
  )
}

export default function AnimatedBackgroundCanvas() {
  return (
    <Canvas camera={{ position: [0, 0, 1] }}>
      <color attach="background" args={["#000000"]} />
      <Stars />
    </Canvas>
  )
}

