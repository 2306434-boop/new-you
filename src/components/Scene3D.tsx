"use client";

import { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Points, PointMaterial, Sphere, MeshDistortMaterial } from "@react-three/drei";
import * as THREE from "three";

function StarField() {
  const ref = useRef<THREE.Points>(null);
  const positions = useMemo(() => {
    const pos = new Float32Array(5000 * 3);
    for (let i = 0; i < 5000; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 100;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 100;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 100;
    }
    return pos;
  }, []);

  useFrame((_, delta) => {
    if (ref.current) {
      ref.current.rotation.x -= delta / 20;
      ref.current.rotation.y -= delta / 30;
    }
  });

  return (
    <Points ref={ref} positions={positions} stride={3} frustumCulled>
      <PointMaterial size={0.08} color="#6ee7f7" sizeAttenuation transparent opacity={0.6} />
    </Points>
  );
}

function FloatingOrb({ position, color, speed, scale }: {
  position: [number, number, number];
  color: string;
  speed: number;
  scale: number;
}) {
  const ref = useRef<THREE.Mesh>(null);
  const offset = useRef(Math.random() * Math.PI * 2);

  useFrame(({ clock }) => {
    if (ref.current) {
      ref.current.position.y = position[1] + Math.sin(clock.elapsedTime * speed + offset.current) * 0.5;
      ref.current.rotation.x = clock.elapsedTime * 0.2;
      ref.current.rotation.z = clock.elapsedTime * 0.1;
    }
  });

  return (
    <Sphere ref={ref} position={position} args={[scale, 64, 64]}>
      <MeshDistortMaterial
        color={color}
        attach="material"
        distort={0.4}
        speed={2}
        roughness={0}
        metalness={0.1}
        transparent
        opacity={0.7}
      />
    </Sphere>
  );
}

function ParticleRing() {
  const ref = useRef<THREE.Points>(null);
  const positions = useMemo(() => {
    const pos = new Float32Array(300 * 3);
    for (let i = 0; i < 300; i++) {
      const angle = (i / 300) * Math.PI * 2;
      const radius = 4 + (Math.random() - 0.5) * 0.5;
      pos[i * 3] = Math.cos(angle) * radius;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 0.3;
      pos[i * 3 + 2] = Math.sin(angle) * radius;
    }
    return pos;
  }, []);

  useFrame((_, delta) => {
    if (ref.current) {
      ref.current.rotation.y += delta * 0.3;
    }
  });

  return (
    <Points ref={ref} positions={positions} stride={3}>
      <PointMaterial size={0.06} color="#a78bfa" sizeAttenuation transparent opacity={0.8} />
    </Points>
  );
}

export default function Scene3D() {
  return (
    <Canvas
      camera={{ position: [0, 0, 8], fov: 60 }}
      style={{ position: "absolute", inset: 0 }}
      gl={{ antialias: true, alpha: true }}
    >
      <ambientLight intensity={0.5} />
      <pointLight position={[10, 10, 10]} intensity={1} color="#6ee7f7" />
      <pointLight position={[-10, -10, -10]} intensity={0.5} color="#a78bfa" />
      <StarField />
      <ParticleRing />
      <FloatingOrb position={[-3, 0, -2]} color="#6ee7f7" speed={0.8} scale={0.8} />
      <FloatingOrb position={[3, 1, -3]} color="#a78bfa" speed={1.1} scale={0.6} />
      <FloatingOrb position={[0, -2, -1]} color="#f472b6" speed={0.6} scale={0.5} />
    </Canvas>
  );
}
