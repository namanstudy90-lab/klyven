"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";

type PointerState = { x: number; y: number };

function Shard({
  position,
  rotation,
  color,
  emissive,
  scale = 1,
  speed = 0.5,
  phase = 0,
  geometry = "ico",
}: {
  position: [number, number, number];
  rotation?: [number, number, number];
  color: string;
  emissive: string;
  scale?: number;
  speed?: number;
  phase?: number;
  geometry?: "ico" | "octa" | "torus";
}) {
  const ref = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (!ref.current) return;
    const t = state.clock.elapsedTime;
    ref.current.position.y =
      position[1] + Math.sin(t * speed + phase) * 0.22;
    ref.current.position.x =
      position[0] + Math.cos(t * speed * 0.7 + phase) * 0.12;
    ref.current.rotation.x = (rotation?.[0] ?? 0) + t * speed * 0.42 + phase;
    ref.current.rotation.y = (rotation?.[1] ?? 0) + t * speed * 0.55;
    ref.current.rotation.z = (rotation?.[2] ?? 0) + Math.sin(t * 0.3) * 0.25;
  });

  return (
    <mesh ref={ref} position={position} rotation={rotation} scale={scale}>
      {geometry === "ico" && <icosahedronGeometry args={[0.42, 0]} />}
      {geometry === "octa" && <octahedronGeometry args={[0.46, 0]} />}
      {geometry === "torus" && <torusGeometry args={[0.34, 0.11, 20, 40]} />}
      <meshPhysicalMaterial
        color={color}
        emissive={emissive}
        emissiveIntensity={0.22}
        metalness={0.52}
        roughness={0.12}
        clearcoat={1}
        clearcoatRoughness={0.08}
        flatShading={geometry !== "torus"}
        transparent
        opacity={0.92}
      />
    </mesh>
  );
}

function Halo() {
  const inner = useRef<THREE.Mesh>(null);
  const outer = useRef<THREE.Mesh>(null);
  const dots = useRef<THREE.Group>(null);

  const ringDots = useMemo(() => {
    const count = 26;
    return Array.from({ length: count }, (_, i) => {
      const angle = (i / count) * Math.PI * 2;
      return {
        x: Math.cos(angle) * 2.95,
        z: Math.sin(angle) * 2.95,
        size: i % 5 === 0 ? 0.07 : 0.035,
      };
    });
  }, []);

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    if (inner.current) {
      inner.current.rotation.z = t * 0.05;
      inner.current.rotation.x = 1.28 + Math.sin(t * 0.25) * 0.1;
    }
    if (outer.current) {
      outer.current.rotation.z = -t * 0.035;
      outer.current.rotation.y = 0.42 + Math.cos(t * 0.2) * 0.12;
    }
    if (dots.current) {
      dots.current.rotation.y += delta * 0.09;
    }
  });

  return (
    <group position={[0, 0.1, -1.8]}>
      <mesh ref={inner} rotation={[1.28, 0, 0]}>
        <torusGeometry args={[2.35, 0.022, 16, 140]} />
        <meshBasicMaterial
          color="#d9ff57"
          transparent
          opacity={0.5}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </mesh>
      <mesh ref={outer} rotation={[0.42, 0.42, 0.3]}>
        <torusGeometry args={[2.95, 0.015, 16, 140]} />
        <meshBasicMaterial
          color="#5b78ff"
          transparent
          opacity={0.42}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </mesh>
      <group ref={dots} rotation={[0.22, 0, 0.18]}>
        {ringDots.map((dot, i) => (
          <mesh key={i} position={[dot.x, 0, dot.z]}>
            <sphereGeometry args={[dot.size, 8, 8]} />
            <meshBasicMaterial
              color={i % 3 === 0 ? "#fff6d8" : "#d9ff57"}
              transparent
              opacity={0.75}
              blending={THREE.AdditiveBlending}
              depthWrite={false}
            />
          </mesh>
        ))}
      </group>
    </group>
  );
}

const PARTICLE_COUNT = 380;

function Dust() {
  const ref = useRef<THREE.Points>(null);

  const [positions, colors] = useMemo(() => {
    const pos = new Float32Array(PARTICLE_COUNT * 3);
    const col = new Float32Array(PARTICLE_COUNT * 3);
    const palette = [
      [0.85, 1, 0.34],
      [0.36, 0.47, 1],
      [1, 0.48, 0.35],
      [0.94, 0.95, 0.88],
    ];
    for (let i = 0; i < PARTICLE_COUNT; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 13;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 8;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 5 - 0.5;
      const c = palette[Math.floor(Math.random() * palette.length)];
      col[i * 3] = c[0];
      col[i * 3 + 1] = c[1];
      col[i * 3 + 2] = c[2];
    }
    return [pos, col];
  }, []);

  useFrame((state, delta) => {
    if (!ref.current) return;
    ref.current.rotation.y += delta * 0.012;
    ref.current.position.y = Math.sin(state.clock.elapsedTime * 0.18) * 0.12;
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-color" args={[colors, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.026}
        vertexColors
        transparent
        opacity={0.72}
        blending={THREE.AdditiveBlending}
        depthWrite={false}
        sizeAttenuation
      />
    </points>
  );
}

function Scene({
  pointer,
}: {
  pointer: React.RefObject<PointerState>;
}) {
  const { viewport } = useThree();
  const parallax = useRef<THREE.Group>(null);
  const scale = Math.max(0.58, Math.min(1, viewport.width / 9.4));

  useFrame(() => {
    if (!parallax.current || !pointer.current) return;
    const targetX = pointer.current.x * 0.26;
    const targetY = pointer.current.y * 0.16;
    parallax.current.position.x +=
      (targetX - parallax.current.position.x) * 0.045;
    parallax.current.position.y +=
      (targetY - parallax.current.position.y) * 0.045;
  });

  return (
    <>
      <ambientLight intensity={0.55} color="#c9d4ff" />
      <directionalLight
        position={[5, 7, 6]}
        intensity={2.4}
        color="#ffffff"
      />
      <directionalLight
        position={[-5, -3, 4]}
        intensity={1.2}
        color="#5b78ff"
      />
      <pointLight
        position={[-4, 2, 2.5]}
        intensity={22}
        color="#d9ff57"
        distance={14}
      />
      <pointLight
        position={[4, -1.5, 2]}
        intensity={18}
        color="#4d6fff"
        distance={14}
      />
      <pointLight
        position={[0, -2.5, 2]}
        intensity={12}
        color="#ff7a59"
        distance={12}
      />

      <group ref={parallax} scale={scale}>
        <Halo />
        <Dust />

        <Shard
          position={[-3.55, 1.75, 0.7]}
          rotation={[0.4, 0.2, 0.1]}
          color="#d9ff57"
          emissive="#8fbf00"
          scale={0.58}
          speed={0.45}
          phase={0.2}
          geometry="ico"
        />
        <Shard
          position={[3.5, 1.55, 0.45]}
          rotation={[0.1, 0.6, 0.25]}
          color="#3f5fff"
          emissive="#1731c7"
          scale={0.52}
          speed={0.38}
          phase={1.4}
          geometry="octa"
        />
        <Shard
          position={[3.15, -1.85, 1]}
          rotation={[0.6, 0.2, 0.25]}
          color="#ff7a59"
          emissive="#d83c1c"
          scale={0.48}
          speed={0.52}
          phase={2.6}
          geometry="torus"
        />
        <Shard
          position={[-3.15, -1.95, 0.85]}
          rotation={[0.2, 0.4, 0.1]}
          color="#eef2ff"
          emissive="#9da9ff"
          scale={0.36}
          speed={0.33}
          phase={3.4}
          geometry="octa"
        />
        <Shard
          position={[-4.15, -0.35, -0.4]}
          rotation={[0.4, 0.1, 0.2]}
          color="#d9ff57"
          emissive="#8fbf00"
          scale={0.24}
          speed={0.6}
          phase={4.2}
          geometry="octa"
        />
        <Shard
          position={[4.15, 0.1, -0.6]}
          rotation={[0.3, 0.5, 0.15]}
          color="#ff7a59"
          emissive="#d83c1c"
          scale={0.2}
          speed={0.55}
          phase={5.1}
          geometry="ico"
        />
      </group>
    </>
  );
}

export function TeamScene() {
  const pointer = useRef<PointerState>({ x: 0, y: 0 });

  useEffect(() => {
    const onMove = (event: PointerEvent) => {
      pointer.current = {
        x: (event.clientX / window.innerWidth) * 2 - 1,
        y: -((event.clientY / window.innerHeight) * 2 - 1),
      };
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  return (
    <div className="tp-scene" aria-hidden="true">
      <Canvas
        dpr={[1, 1.5]}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: "high-performance",
        }}
        camera={{ position: [0, 0, 8], fov: 42 }}
        onCreated={({ gl }) => {
          gl.setClearColor(0x000000, 0);
        }}
      >
        <Scene pointer={pointer} />
      </Canvas>
    </div>
  );
}
