"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Float, MeshTransmissionMaterial, Sparkles, Environment, Torus } from "@react-three/drei";
import { useRef } from "react";
import type { Group, Mesh } from "three";

// Faceted gem (octahedron) - nods to the Gems division
function Gem() {
  const ref = useRef<Mesh>(null);
  useFrame((state, delta) => {
    if (!ref.current) return;
    ref.current.rotation.y += delta * 0.35;
    // lean slightly towards the pointer
    ref.current.rotation.x = state.pointer.y * 0.3;
    ref.current.rotation.z = -state.pointer.x * 0.2;
  });
  return (
    <Float speed={1.6} rotationIntensity={0.4} floatIntensity={1.2}>
      <mesh ref={ref} scale={1.45}>
        <octahedronGeometry args={[1, 0]} />
        <MeshTransmissionMaterial
          color="#ffd88a"
          thickness={1.2}
          roughness={0.05}
          transmission={1}
          ior={2.4}
          chromaticAberration={0.6}
          anisotropy={0.3}
          distortion={0.2}
          backside
        />
      </mesh>
    </Float>
  );
}

// Wireframe globe with orbit rings - nods to travel / trade worldwide
function Globe() {
  const group = useRef<Group>(null);
  useFrame((_, delta) => {
    if (group.current) group.current.rotation.y -= delta * 0.12;
  });
  return (
    <group ref={group}>
      <mesh>
        <sphereGeometry args={[2.6, 32, 20]} />
        <meshBasicMaterial color="#2457e6" wireframe transparent opacity={0.22} />
      </mesh>
      <Torus args={[3.3, 0.012, 8, 160]} rotation={[Math.PI / 2.4, 0, 0]}>
        <meshBasicMaterial color="#d4a03a" transparent opacity={0.9} />
      </Torus>
      <Torus args={[3.7, 0.01, 8, 160]} rotation={[Math.PI / 1.8, 0.6, 0]}>
        <meshBasicMaterial color="#2457e6" transparent opacity={0.55} />
      </Torus>
      {/* small satellites riding the rings */}
      <mesh position={[3.3, 0, 0]}>
        <sphereGeometry args={[0.09, 16, 16]} />
        <meshBasicMaterial color="#d4a03a" />
      </mesh>
      <mesh position={[-2.2, 2.5, 1.2]}>
        <sphereGeometry args={[0.07, 16, 16]} />
        <meshBasicMaterial color="#2457e6" />
      </mesh>
    </group>
  );
}

export default function HeroScene() {
  return (
    <Canvas camera={{ position: [0, 0, 8], fov: 45 }} dpr={[1, 1.75]} gl={{ antialias: true, alpha: true }}>
      <ambientLight intensity={0.8} />
      <directionalLight position={[5, 5, 5]} intensity={2} color="#fff1d0" />
      <pointLight position={[-4, -2, 3]} intensity={30} color="#2457e6" />
      <Globe />
      <Gem />
      <Sparkles count={80} scale={9} size={2.5} speed={0.3} color="#d4a03a" />
      <Environment preset="city" />
    </Canvas>
  );
}
