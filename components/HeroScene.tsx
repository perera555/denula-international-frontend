"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Float, MeshTransmissionMaterial, QuadraticBezierLine, Sparkles } from "@react-three/drei";
import { useMemo, useRef } from "react";
import * as THREE from "three";
// [lat, lon] of every land dot - pre-computed by scripts/generate-land-dots.mjs
// (working it out in the browser takes nearly a minute)
import LAND_DOTS from "@/lib/land-dots.json";

const R = 2.2; // globe radius
const HOME = { lat: 6.93, lon: 79.86 }; // Colombo / Kaduwela
const CITIES = [
  { lat: 25.2, lon: 55.27 }, // Dubai
  { lat: 51.51, lon: -0.13 }, // London
  { lat: 35.68, lon: 139.69 }, // Tokyo
  { lat: 1.35, lon: 103.82 }, // Singapore
  { lat: -33.87, lon: 151.21 }, // Sydney
  { lat: 4.18, lon: 73.51 }, // Malé
  { lat: 13.75, lon: 100.5 }, // Bangkok
  { lat: 40.71, lon: -74.01 }, // New York
];

function toVector(lat: number, lon: number, radius = R) {
  const phi = THREE.MathUtils.degToRad(90 - lat);
  const theta = THREE.MathUtils.degToRad(lon + 180);
  return new THREE.Vector3(-radius * Math.sin(phi) * Math.cos(theta), radius * Math.cos(phi), radius * Math.sin(phi) * Math.sin(theta));
}

// round, soft-edged dot for the land points
function dotTexture() {
  const size = 64;
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = size;
  const ctx = canvas.getContext("2d")!;
  const g = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  g.addColorStop(0, "rgba(255,255,255,1)");
  g.addColorStop(0.45, "rgba(255,255,255,0.9)");
  g.addColorStop(1, "rgba(255,255,255,0)");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, size, size);
  return new THREE.CanvasTexture(canvas);
}

// The continents as glowing dots; South Asia (home) glows gold
function useLandPoints() {
  return useMemo(() => {
    const positions: number[] = [];
    const colors: number[] = [];
    const blue = new THREE.Color("#9dbbff");
    const pale = new THREE.Color("#c7d6ff");
    const gold = new THREE.Color("#f3cd7a");
    for (const [lat, lon] of LAND_DOTS as [number, number][]) {
      const v = toVector(lat, lon, R * 1.003);
      positions.push(v.x, v.y, v.z);
      const near = Math.hypot(lat - HOME.lat, lon - HOME.lon) < 14;
      const c = near ? gold : blue.clone().lerp(pale, ((lat * 7 + lon * 13) % 10) / 25 + 0.1);
      colors.push(c.r, c.g, c.b);
    }
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
    geometry.setAttribute("color", new THREE.Float32BufferAttribute(colors, 3));
    return geometry;
  }, []);
}

// soft blue halo around the planet (fresnel glow, drawn from the inside)
const atmosphereMaterial = new THREE.ShaderMaterial({
  transparent: true,
  side: THREE.BackSide,
  blending: THREE.AdditiveBlending,
  depthWrite: false,
  uniforms: { glowColor: { value: new THREE.Color("#4f86ff") } },
  vertexShader: `
    varying vec3 vNormal;
    void main() {
      vNormal = normalize(normalMatrix * normal);
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }`,
  fragmentShader: `
    uniform vec3 glowColor;
    varying vec3 vNormal;
    void main() {
      float intensity = pow(0.72 - dot(vNormal, vec3(0.0, 0.0, 1.0)), 3.0);
      gl_FragColor = vec4(glowColor, 1.0) * intensity * 1.6;
    }`,
});

function Arc({ to, delay }: { to: { lat: number; lon: number }; delay: number }) {
  const ref = useRef<{ material: { dashOffset: number } } | null>(null);
  const [start, mid, end] = useMemo(() => {
    const a = toVector(HOME.lat, HOME.lon);
    const b = toVector(to.lat, to.lon);
    const lift = 1 + a.distanceTo(b) * 0.28;
    const m = a.clone().add(b).multiplyScalar(0.5).normalize().multiplyScalar(R * lift);
    return [a, m, b];
  }, [to]);
  useFrame((_, delta) => {
    if (ref.current) ref.current.material.dashOffset -= delta * (0.5 + delay * 0.05);
  });
  return (
    <QuadraticBezierLine
      // drei's Line2 typing doesn't expose the dashed material, so keep a loose ref
      ref={ref as never}
      start={start}
      mid={mid}
      end={end}
      color="#f3cd7a"
      lineWidth={1.6}
      dashed
      dashScale={6}
      dashSize={0.6}
      gapSize={0.4}
      transparent
      opacity={0.9}
    />
  );
}

function Marker({ lat, lon, home }: { lat: number; lon: number; home?: boolean }) {
  const ring = useRef<THREE.Mesh>(null);
  const position = useMemo(() => toVector(lat, lon, R * 1.01), [lat, lon]);
  const quaternion = useMemo(() => new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 0, 1), position.clone().normalize()), [position]);
  useFrame(({ clock }) => {
    if (!ring.current) return;
    const t = (clock.elapsedTime * 0.8 + lat) % 1;
    ring.current.scale.setScalar(1 + t * (home ? 3 : 2));
    (ring.current.material as THREE.MeshBasicMaterial).opacity = 0.8 * (1 - t);
  });
  return (
    <group position={position} quaternion={quaternion}>
      <mesh>
        <sphereGeometry args={[home ? 0.06 : 0.035, 16, 16]} />
        <meshBasicMaterial color={home ? "#ffd27a" : "#ffffff"} toneMapped={false} />
      </mesh>
      <mesh ref={ring}>
        <ringGeometry args={[0.05, 0.075, 32]} />
        <meshBasicMaterial color={home ? "#f3cd7a" : "#8fb2ff"} transparent blending={THREE.AdditiveBlending} depthWrite={false} side={THREE.DoubleSide} />
      </mesh>
    </group>
  );
}

// Holographic Earth: dotted continents, atmosphere, flight arcs from Sri Lanka
function Globe() {
  const group = useRef<THREE.Group>(null);
  const land = useLandPoints();
  const dot = useMemo(dotTexture, []);
  useFrame((state, delta) => {
    if (!group.current) return;
    group.current.rotation.y += delta * 0.08;
    group.current.rotation.x = THREE.MathUtils.lerp(group.current.rotation.x, 0.25 + state.pointer.y * 0.12, 0.05);
  });
  return (
    <group rotation={[0, 0, THREE.MathUtils.degToRad(-12)]}>
      <group ref={group} rotation={[0.25, -2.6, 0]}>
        {/* deep ocean body */}
        <mesh>
          <sphereGeometry args={[R, 64, 64]} />
          <meshPhysicalMaterial color="#071633" roughness={0.6} metalness={0.2} clearcoat={0.6} transparent opacity={0.92} />
        </mesh>
        {/* faint latitude / longitude grid */}
        <mesh>
          <sphereGeometry args={[R * 1.001, 36, 18]} />
          <meshBasicMaterial color="#3d6bff" wireframe transparent opacity={0.07} />
        </mesh>
        <points geometry={land}>
          <pointsMaterial size={0.075} map={dot} vertexColors transparent alphaTest={0.05} depthWrite={false} blending={THREE.AdditiveBlending} sizeAttenuation />
        </points>
        <Marker lat={HOME.lat} lon={HOME.lon} home />
        {CITIES.map((c, i) => (
          <group key={i}>
            <Marker lat={c.lat} lon={c.lon} />
            <Arc to={c} delay={i} />
          </group>
        ))}
      </group>
      <mesh scale={1.18} material={atmosphereMaterial}>
        <sphereGeometry args={[R, 64, 64]} />
      </mesh>
    </group>
  );
}

// Round brilliant-cut sapphire: table, crown, girdle and pavilion as real facets
function Sapphire() {
  const ref = useRef<THREE.Mesh>(null);
  const geometry = useMemo(() => {
    const profile = [
      new THREE.Vector2(0, -1.0), // culet
      new THREE.Vector2(1.0, 0.0), // girdle (bottom)
      new THREE.Vector2(1.0, 0.07), // girdle (top)
      new THREE.Vector2(0.78, 0.34), // crown break
      new THREE.Vector2(0.56, 0.46), // table edge
      new THREE.Vector2(0, 0.46), // table centre
    ];
    const lathe = new THREE.LatheGeometry(profile, 16).toNonIndexed();
    lathe.computeVertexNormals(); // non-indexed -> every facet gets its own flat normal
    return lathe;
  }, []);
  useFrame((state, delta) => {
    if (!ref.current) return;
    ref.current.rotation.y += delta * 0.45;
    ref.current.rotation.x = THREE.MathUtils.lerp(ref.current.rotation.x, 0.55 + state.pointer.y * 0.25, 0.06);
    ref.current.rotation.z = THREE.MathUtils.lerp(ref.current.rotation.z, -state.pointer.x * 0.25, 0.06);
  });
  return (
    <Float speed={1.4} rotationIntensity={0.3} floatIntensity={0.9}>
      <mesh ref={ref} geometry={geometry} position={[-1.45, 0.1, 2.3]} scale={0.68}>
        <MeshTransmissionMaterial
          color="#5b84ff"
          attenuationColor="#1d3fd6"
          attenuationDistance={1.1}
          thickness={1.4}
          roughness={0}
          transmission={1}
          ior={1.77}
          chromaticAberration={0.9}
          anisotropicBlur={0.05}
          distortion={0.1}
          samples={6}
          resolution={512}
          backside
        />
      </mesh>
    </Float>
  );
}

// Golden orbit ring + a tiny satellite riding it
function Orbit() {
  const sat = useRef<THREE.Mesh>(null);
  useFrame(({ clock }) => {
    if (!sat.current) return;
    const t = clock.elapsedTime * 0.35;
    sat.current.position.set(Math.cos(t) * 3.25, 0, Math.sin(t) * 3.25);
  });
  return (
    <group rotation={[Math.PI / 2.25, 0.25, 0.15]}>
      <mesh>
        <torusGeometry args={[3.25, 0.008, 8, 200]} />
        <meshBasicMaterial color="#f3cd7a" transparent opacity={0.75} blending={THREE.AdditiveBlending} toneMapped={false} />
      </mesh>
      <mesh ref={sat}>
        <sphereGeometry args={[0.07, 16, 16]} />
        <meshBasicMaterial color="#ffe2a3" toneMapped={false} />
      </mesh>
    </group>
  );
}

export default function HeroScene() {
  return (
    <Canvas camera={{ position: [0, 0, 8.2], fov: 42 }} dpr={[1, 1.75]} gl={{ antialias: true, alpha: true }}>
      <ambientLight intensity={0.5} />
      <directionalLight position={[5, 4, 6]} intensity={2.4} color="#fff4dc" />
      <pointLight position={[-5, -2, 4]} intensity={40} color="#3d6bff" />
      <Globe />
      <Orbit />
      <Sapphire />
      <Sparkles count={70} scale={10} size={2.2} speed={0.25} color="#f3cd7a" opacity={0.8} />
      <Environment preset="city" />
    </Canvas>
  );
}
