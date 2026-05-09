"use client";

import { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Stars, Float } from "@react-three/drei";
import * as THREE from "three";

function AISphere() {
  const innerRef = useRef<THREE.Mesh>(null);
  const outerRef = useRef<THREE.Mesh>(null);
  const ring1Ref = useRef<THREE.Mesh>(null);
  const ring2Ref = useRef<THREE.Mesh>(null);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    if (innerRef.current) {
      innerRef.current.rotation.y = t * 0.25;
      innerRef.current.rotation.z = t * 0.08;
    }
    if (outerRef.current) {
      outerRef.current.rotation.y = -t * 0.18;
      outerRef.current.rotation.x = t * 0.12;
    }
    if (ring1Ref.current) {
      ring1Ref.current.rotation.z = t * 0.4;
    }
    if (ring2Ref.current) {
      ring2Ref.current.rotation.x = t * 0.3;
      ring2Ref.current.rotation.z = -t * 0.2;
    }
  });

  return (
    <Float speed={1.8} rotationIntensity={0.4} floatIntensity={0.6}>
      <group>
        {/* Core sphere */}
        <mesh ref={innerRef}>
          <sphereGeometry args={[0.9, 64, 64]} />
          <meshStandardMaterial
            color="#0055ff"
            emissive="#002299"
            emissiveIntensity={3}
            transparent
            opacity={0.5}
            roughness={0.05}
            metalness={0.9}
          />
        </mesh>

        {/* Wireframe shell */}
        <mesh ref={outerRef} scale={1.5}>
          <icosahedronGeometry args={[1, 2]} />
          <meshBasicMaterial
            color="#00f5ff"
            wireframe
            transparent
            opacity={0.25}
          />
        </mesh>

        {/* Orbit ring 1 */}
        <mesh ref={ring1Ref} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[1.5, 0.012, 16, 120]} />
          <meshBasicMaterial color="#a855f7" transparent opacity={0.7} />
        </mesh>

        {/* Orbit ring 2 */}
        <mesh ref={ring2Ref} rotation={[Math.PI / 3, Math.PI / 4, 0]}>
          <torusGeometry args={[1.75, 0.007, 16, 120]} />
          <meshBasicMaterial color="#00f5ff" transparent opacity={0.45} />
        </mesh>

        {/* Glow core */}
        <mesh>
          <sphereGeometry args={[0.6, 32, 32]} />
          <meshBasicMaterial color="#00aaff" transparent opacity={0.35} />
        </mesh>

        {/* Point lights for glow feel */}
        <pointLight color="#00f5ff" intensity={3} distance={6} />
        <pointLight color="#a855f7" intensity={1.5} distance={4} position={[2, 1, 1]} />
      </group>
    </Float>
  );
}

function MovingParticles() {
  const pointsRef = useRef<THREE.Points>(null);

  const positions = useMemo(() => {
    const count = 2000;
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const r = 3 + Math.random() * 6;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      arr[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      arr[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      arr[i * 3 + 2] = r * Math.cos(phi);
    }
    return arr;
  }, []);

  useFrame(({ clock }) => {
    if (pointsRef.current) {
      pointsRef.current.rotation.y = clock.getElapsedTime() * 0.04;
      pointsRef.current.rotation.x = clock.getElapsedTime() * 0.02;
    }
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />
      </bufferGeometry>
      <pointsMaterial
        color="#00f5ff"
        size={0.018}
        transparent
        opacity={0.6}
        sizeAttenuation
      />
    </points>
  );
}

export default function HeroCanvas() {
  return (
    <Canvas
      camera={{ position: [0, 0, 5], fov: 60 }}
      style={{ background: "transparent" }}
      gl={{ antialias: true, alpha: true }}
      dpr={[1, 2]}
    >
      <ambientLight intensity={0.2} />
      <pointLight position={[10, 10, 10]} color="#3b82f6" intensity={2} />
      <pointLight position={[-10, -5, -10]} color="#a855f7" intensity={1} />
      <Stars
        radius={100}
        depth={50}
        count={4000}
        factor={3}
        fade
        speed={0.5}
      />
      <MovingParticles />
      <AISphere />
    </Canvas>
  );
}
