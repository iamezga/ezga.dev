import { Canvas, useFrame } from '@react-three/fiber';
import type { MotionValue } from 'motion/react';
import { Float, MeshDistortMaterial } from '@react-three/drei';
import { useRef } from 'react';
import * as THREE from 'three';
import { useApp } from '../context/AppContext';

const COLORS = {
  dark: { accent: '#a78bfa', accent2: '#ff008f', fog: '#0a0a0c' },
  light: { accent: '#6d28d9', accent2: '#d81b8f', fog: '#f6f6f3' },
};

function Shape({ progress }: { progress?: MotionValue<number> }) {
  const mesh = useRef<THREE.Mesh>(null);
  const { theme } = useApp();
  const colors = COLORS[theme];

  useFrame((state, delta) => {
    if (!mesh.current) return;
    const boost = progress ? progress.get() * 2.2 : 0;
    mesh.current.rotation.y += delta * (0.15 + boost);
    mesh.current.rotation.x =
      Math.sin(state.clock.elapsedTime * 0.2) * 0.15 + (progress?.get() ?? 0) * 0.8;
    const s = 1 + (progress?.get() ?? 0) * 0.35;
    mesh.current.scale.setScalar(THREE.MathUtils.lerp(mesh.current.scale.x, s, 0.08));
  });

  return (
    <Float speed={1.4} rotationIntensity={0.4} floatIntensity={0.6}>
      <mesh ref={mesh}>
        <icosahedronGeometry args={[1.6, 24]} />
        <MeshDistortMaterial
          color={colors.accent}
          transparent
          opacity={0.28}
          roughness={0.15}
          metalness={0.1}
          distort={0.35}
          speed={1.6}
        />
      </mesh>
      <mesh>
        <icosahedronGeometry args={[1.6, 1]} />
        <meshBasicMaterial color={colors.accent} wireframe transparent opacity={0.3} />
      </mesh>
      <mesh scale={1.12}>
        <icosahedronGeometry args={[1.6, 1]} />
        <meshBasicMaterial color={colors.accent2} wireframe transparent opacity={0.08} />
      </mesh>
    </Float>
  );
}

function Particles({ progress }: { progress?: MotionValue<number> }) {
  const count = 350;
  const positions = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    positions[i * 3] = (Math.random() - 0.5) * 9;
    positions[i * 3 + 1] = (Math.random() - 0.5) * 9;
    positions[i * 3 + 2] = (Math.random() - 0.5) * 9;
  }
  const ref = useRef<THREE.Points>(null);
  const { theme } = useApp();
  useFrame((_, delta) => {
    if (ref.current) ref.current.rotation.y += delta * (0.02 + (progress?.get() ?? 0) * 0.15);
  });
  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        color={COLORS[theme].accent}
        size={0.02}
        transparent
        opacity={0.55}
        sizeAttenuation
      />
    </points>
  );
}

export default function Scene3D({
  progress,
  frameloop = 'always',
}: {
  progress?: MotionValue<number>;
  frameloop?: 'always' | 'demand' | 'never';
}) {
  const { theme } = useApp();
  return (
    <Canvas
      camera={{ position: [0, 0, 5.4], fov: 45 }}
      dpr={[1, 1.8]}
      frameloop={frameloop}
      gl={{ alpha: true, antialias: true }}
    >
      <fog attach="fog" args={[COLORS[theme].fog, 4.5, 8.5]} />
      <ambientLight intensity={0.6} />
      <Shape progress={progress} />
      <Particles progress={progress} />
    </Canvas>
  );
}
