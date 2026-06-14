import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Sparkles } from '@react-three/drei';
import * as THREE from 'three';
import { useStore } from '../state/store';
import { codonCenterX } from '../biology/translationLayout';

/** Ribosoma: subunità grande (sopra) e piccola (sotto) che scorrono sull'mRNA. */
export function Ribosome() {
  const ref = useRef<THREE.Group>(null);

  useFrame((state) => {
    const { progress, coding } = useStore.getState();
    if (!ref.current) return;
    ref.current.position.x = codonCenterX(progress * 3, coding.length);
    const pulse = 1 + Math.sin(state.clock.elapsedTime * 3) * 0.03;
    ref.current.scale.setScalar(pulse);
  });

  return (
    <group ref={ref}>
      {/* Subunità maggiore */}
      <mesh position={[0, 1.5, 0]}>
        <sphereGeometry args={[2.6, 32, 32]} />
        <meshStandardMaterial
          color="#9b8cce"
          transparent
          opacity={0.45}
          emissive="#6c5ce7"
          emissiveIntensity={0.35}
          roughness={0.4}
          depthWrite={false}
        />
      </mesh>
      {/* Subunità minore */}
      <mesh position={[0, -1.1, 0]}>
        <sphereGeometry args={[2.0, 32, 32]} />
        <meshStandardMaterial
          color="#6fb3d6"
          transparent
          opacity={0.45}
          emissive="#2980b9"
          emissiveIntensity={0.3}
          roughness={0.4}
          depthWrite={false}
        />
      </mesh>
      <Sparkles count={26} scale={[6, 5, 4]} size={3} speed={0.5} color="#dcd6ff" />
    </group>
  );
}
