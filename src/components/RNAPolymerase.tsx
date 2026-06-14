import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Sparkles } from '@react-three/drei';
import * as THREE from 'three';
import { useStore } from '../state/store';
import { helixY } from '../biology/helix';

/** Enzima RNA polimerasi: blob translucido che scorre lungo il DNA con particelle. */
export function RNAPolymerase() {
  const ref = useRef<THREE.Group>(null);

  useFrame((state) => {
    const { progress, coding } = useStore.getState();
    if (!ref.current) return;
    ref.current.position.y = helixY(progress, coding.length);
    const pulse = 1 + Math.sin(state.clock.elapsedTime * 4) * 0.04;
    ref.current.scale.setScalar(pulse);
  });

  return (
    <group ref={ref}>
      {/* Corpo translucido dell'enzima */}
      <mesh>
        <icosahedronGeometry args={[3.3, 1]} />
        <meshStandardMaterial
          color="#7b5cff"
          transparent
          opacity={0.18}
          emissive="#7b5cff"
          emissiveIntensity={0.7}
          roughness={0.2}
          depthWrite={false}
        />
      </mesh>
      {/* Reticolo esterno */}
      <mesh>
        <icosahedronGeometry args={[3.35, 1]} />
        <meshBasicMaterial color="#bcd0ff" wireframe transparent opacity={0.25} />
      </mesh>
      {/* Sito attivo luminoso */}
      <mesh>
        <sphereGeometry args={[0.6, 16, 16]} />
        <meshBasicMaterial color="#ffffff" />
      </mesh>
      {/* Effetto particellare */}
      <Sparkles count={34} scale={6} size={3.5} speed={0.6} color="#cfe0ff" />
    </group>
  );
}
