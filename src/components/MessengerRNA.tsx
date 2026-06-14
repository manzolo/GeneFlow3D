import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { useStore } from '../state/store';
import { RNA_COLORS, transcribe } from '../biology/genetics';
import { helixY } from '../biology/helix';

// Direzione lungo cui l'mRNA esce dalla polimerasi (a lato e verso il basso).
const EXIT_DIR = new THREE.Vector3(1, -0.45, 0.35).normalize();
const SPACING = 0.62; // distanza fra nucleotidi lungo la coda

/**
 * Filamento di mRNA che cresce base per base man mano che la polimerasi avanza.
 * I nucleotidi già sintetizzati formano una coda che esce dall'enzima.
 */
export function MessengerRNA() {
  const template = useStore((s) => s.template);
  const n = useStore((s) => s.coding.length);

  const mrna = useMemo(() => transcribe(template), [template]);
  const refs = useRef<(THREE.Group | null)[]>([]);

  useFrame(() => {
    const { progress } = useStore.getState();
    const polyY = helixY(progress, n);
    for (let i = 0; i < mrna.length; i++) {
      const g = refs.current[i];
      if (!g) continue;
      const made = progress - i; // quante basi fa è stato sintetizzato
      if (made <= 0) {
        g.scale.setScalar(0); // non ancora sintetizzato
        continue;
      }
      // Posizione lungo la coda che esce dalla polimerasi.
      const along = EXIT_DIR.clone().multiplyScalar(made * SPACING);
      // Leggera ondulazione per un aspetto più organico.
      along.x += Math.sin(made * 0.9) * 0.4;
      along.z += Math.cos(made * 0.9) * 0.4;
      g.position.set(along.x + 3, polyY + along.y, along.z);
      // "Pop-in" del nucleotide appena aggiunto.
      g.scale.setScalar(Math.min(1, made * 1.5));
    }
  });

  return (
    <group>
      {mrna.map((base, i) => (
        <group key={i} ref={(el) => (refs.current[i] = el)} scale={0}>
          <mesh>
            <sphereGeometry args={[0.4, 20, 20]} />
            <meshStandardMaterial
              color={RNA_COLORS[base]}
              emissive={RNA_COLORS[base]}
              emissiveIntensity={0.6}
              roughness={0.25}
            />
          </mesh>
        </group>
      ))}
    </group>
  );
}
