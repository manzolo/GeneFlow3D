import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { useStore } from '../state/store';
import { aminoColor, transcribe, translate } from '../biology/genetics';
import { codonCenterX, EXIT_Y } from '../biology/translationLayout';

/** Posizione locale del residuo k lungo una spirale (alfa-elica stilizzata). */
function spiralPos(k: number): THREE.Vector3 {
  const t = k * 0.65;
  const r = 1.3 + k * 0.04;
  return new THREE.Vector3(Math.cos(t) * r, k * 0.42, Math.sin(t) * r - 1);
}

/** Catena polipeptidica che cresce dall'uscita del ribosoma e si ripiega. */
export function Polypeptide() {
  const template = useStore((s) => s.template);
  const n = useStore((s) => s.coding.length);

  const residues = useMemo(() => translate(transcribe(template)), [template]);
  const anchor = useRef<THREE.Group>(null);
  const refs = useRef<(THREE.Group | null)[]>([]);

  useFrame(() => {
    const { progress } = useStore.getState();
    // L'intera catena è ancorata all'uscita del ribosoma e si muove con esso.
    if (anchor.current) {
      anchor.current.position.set(codonCenterX(progress * 3, n), EXIT_Y, 0);
    }
    const done = Math.floor(progress);
    for (let k = 0; k < residues.length; k++) {
      const g = refs.current[k];
      if (!g) continue;
      // "Pop-in" del residuo appena formato.
      const made = progress - k;
      g.scale.setScalar(k < done ? Math.min(1, made) : 0);
    }
  });

  return (
    <group ref={anchor}>
      {residues.map((res, k) => {
        const p = spiralPos(k);
        return (
          <group key={k} ref={(el) => (refs.current[k] = el)} position={p} scale={0}>
            <mesh>
              <sphereGeometry args={[0.55, 20, 20]} />
              <meshStandardMaterial
                color={aminoColor(res.aa)}
                emissive={aminoColor(res.aa)}
                emissiveIntensity={0.4}
                roughness={0.35}
              />
            </mesh>
          </group>
        );
      })}
    </group>
  );
}
