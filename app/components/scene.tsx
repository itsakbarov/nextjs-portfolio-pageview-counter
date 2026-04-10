"use client";

import { useRef, useMemo, Suspense } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Points, PointMaterial } from "@react-three/drei";
import * as THREE from "three";

// Starfield of random points
function Stars({ count = 3000 }: { count?: number }) {
  const ref = useRef<THREE.Points>(null!);

  const positions = useMemo(() => {
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const r = 8 + Math.random() * 12;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      pos[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      pos[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      pos[i * 3 + 2] = r * Math.cos(phi);
    }
    return pos;
  }, [count]);

  useFrame((_, delta) => {
    if (ref.current) {
      ref.current.rotation.x -= delta * 0.025;
      ref.current.rotation.y -= delta * 0.015;
    }
  });

  return (
    <Points ref={ref} positions={positions} stride={3} frustumCulled={false}>
      <PointMaterial
        transparent
        color="#ffffff"
        size={0.015}
        sizeAttenuation
        depthWrite={false}
        opacity={0.6}
      />
    </Points>
  );
}

// Floating torus knot
function FloatingShape() {
  const meshRef = useRef<THREE.Mesh>(null!);
  const t = useRef(0);

  useFrame((_, delta) => {
    t.current += delta;
    if (meshRef.current) {
      meshRef.current.rotation.x = t.current * 0.3;
      meshRef.current.rotation.y = t.current * 0.2;
      meshRef.current.position.y = Math.sin(t.current * 0.5) * 0.3;
    }
  });

  return (
    <mesh ref={meshRef} position={[2.5, 0, -1]}>
      <torusKnotGeometry args={[0.7, 0.25, 100, 16]} />
      <meshStandardMaterial
        color="#3b82f6"
        metalness={0.8}
        roughness={0.15}
        emissive="#1d4ed8"
        emissiveIntensity={0.3}
        wireframe={false}
      />
    </mesh>
  );
}

// Floating icosahedron
function FloatingIco() {
  const meshRef = useRef<THREE.Mesh>(null!);
  const t = useRef(Math.PI);

  useFrame((_, delta) => {
    t.current += delta;
    if (meshRef.current) {
      meshRef.current.rotation.x = t.current * 0.25;
      meshRef.current.rotation.z = t.current * 0.35;
      meshRef.current.position.y = Math.sin(t.current * 0.4) * 0.25;
    }
  });

  return (
    <mesh ref={meshRef} position={[-2.8, 0.5, -0.5]}>
      <icosahedronGeometry args={[0.65, 0]} />
      <meshStandardMaterial
        color="#8b5cf6"
        metalness={0.7}
        roughness={0.2}
        emissive="#6d28d9"
        emissiveIntensity={0.25}
        wireframe
      />
    </mesh>
  );
}

// Floating octahedron
function FloatingOct() {
  const meshRef = useRef<THREE.Mesh>(null!);
  const t = useRef(Math.PI / 2);

  useFrame((_, delta) => {
    t.current += delta;
    if (meshRef.current) {
      meshRef.current.rotation.y = t.current * 0.4;
      meshRef.current.rotation.x = t.current * 0.15;
      meshRef.current.position.y = Math.sin(t.current * 0.35) * 0.2;
    }
  });

  return (
    <mesh ref={meshRef} position={[0, -1.8, -0.5]}>
      <octahedronGeometry args={[0.5, 0]} />
      <meshStandardMaterial
        color="#ec4899"
        metalness={0.9}
        roughness={0.1}
        emissive="#be185d"
        emissiveIntensity={0.3}
      />
    </mesh>
  );
}

// Grid plane
function GridPlane() {
  return (
    <gridHelper
      args={[20, 30, "#1e1e2e", "#1e1e2e"]}
      position={[0, -2.5, 0]}
      rotation={[0, 0, 0]}
    />
  );
}

export default function HeroScene() {
  return (
    <Canvas
      camera={{ position: [0, 0, 5], fov: 60 }}
      gl={{ antialias: true, alpha: true }}
      style={{ background: "transparent" }}
      dpr={[1, 2]}
    >
      {/* Lighting */}
      <ambientLight intensity={0.3} />
      <pointLight position={[5, 5, 5]} intensity={1.5} color="#60a5fa" />
      <pointLight position={[-5, -5, 3]} intensity={0.8} color="#8b5cf6" />
      <pointLight position={[0, 5, -5]} intensity={0.6} color="#ec4899" />
      <directionalLight position={[0, 2, 2]} intensity={0.5} color="#ffffff" />

      <Suspense fallback={null}>
        <Stars count={2500} />
        <FloatingShape />
        <FloatingIco />
        <FloatingOct />
        <GridPlane />
      </Suspense>
    </Canvas>
  );
}
