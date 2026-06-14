import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { useStore } from '../state/store';
import {
  RNA_COLORS,
  transcribe,
  translate,
  aminoColor,
  type RNABase,
} from '../biology/genetics';
import { ntX, ntY, codonCenterX, EXIT_Y } from '../biology/translationLayout';
import { Ribosome } from './Ribosome';
import { Polypeptide } from './Polypeptide';

/** Avanza la traduzione a ogni frame. */
function Ticker() {
  useFrame((_, dt) => useStore.getState().tick(dt));
  return null;
}

/** mRNA disteso orizzontalmente; il codone sotto il ribosoma è evidenziato. */
function LinearMRNA({ mrna, highlightCodon }: { mrna: RNABase[]; highlightCodon: number }) {
  const n = mrna.length;

  const backbone = useMemo(() => {
    if (n < 2) return null;
    const pts = mrna.map((_, j) => new THREE.Vector3(ntX(j, n), ntY(j), 0));
    const curve = new THREE.CatmullRomCurve3(pts);
    return new THREE.TubeGeometry(curve, n * 6, 0.12, 8, false);
  }, [mrna, n]);

  return (
    <group>
      {mrna.map((base, j) => {
        const inCodon = Math.floor(j / 3) === highlightCodon;
        return (
          <mesh key={j} position={[ntX(j, n), ntY(j), 0]} scale={inCodon ? 1.35 : 1}>
            <sphereGeometry args={[0.34, 18, 18]} />
            <meshStandardMaterial
              color={RNA_COLORS[base]}
              emissive={RNA_COLORS[base]}
              emissiveIntensity={inCodon ? 1 : 0.5}
              roughness={0.3}
            />
          </mesh>
        );
      })}
      {backbone && (
        <mesh geometry={backbone}>
          <meshStandardMaterial color="#e67e22" emissive="#e67e22" emissiveIntensity={0.25} roughness={0.4} />
        </mesh>
      )}
    </group>
  );
}

/** tRNA a forma di L che porta l'amminoacido nel sito A del ribosoma. */
function TransferRNA() {
  const ref = useRef<THREE.Group>(null);
  const aminoRef = useRef<THREE.MeshStandardMaterial>(null);
  const template = useStore((s) => s.template);
  const n = useStore((s) => s.coding.length);
  const residues = useMemo(() => translate(transcribe(template)), [template]);

  useFrame(() => {
    const { progress } = useStore.getState();
    const codon = Math.floor(progress);
    const g = ref.current;
    if (!g) return;
    if (codon >= residues.length) {
      g.scale.setScalar(0);
      return;
    }
    g.scale.setScalar(1);
    const f = progress - codon; // 0..1 dentro il codone corrente
    // Discesa nel primo terzo, poi resta agganciato.
    const drop = Math.max(0, 1 - f * 3);
    g.position.set(codonCenterX(codon * 3, n), EXIT_Y - 1 + drop * 8, 0);
    if (aminoRef.current) {
      const c = aminoColor(residues[codon].aa);
      aminoRef.current.color.set(c);
      aminoRef.current.emissive.set(c);
    }
  });

  return (
    <group ref={ref}>
      {/* Stelo verticale del tRNA */}
      <mesh position={[0, -0.9, 0]}>
        <cylinderGeometry args={[0.16, 0.16, 1.8, 8]} />
        <meshStandardMaterial color="#95a5a6" roughness={0.6} />
      </mesh>
      {/* Braccio dell'anticodone */}
      <mesh position={[-0.5, -1.7, 0]} rotation={[0, 0, Math.PI / 3]}>
        <cylinderGeometry args={[0.14, 0.14, 1.1, 8]} />
        <meshStandardMaterial color="#7f8c8d" roughness={0.6} />
      </mesh>
      {/* Amminoacido trasportato (in cima) */}
      <mesh position={[0, 0.2, 0]}>
        <sphereGeometry args={[0.55, 20, 20]} />
        <meshStandardMaterial ref={aminoRef} emissiveIntensity={0.5} roughness={0.35} />
      </mesh>
    </group>
  );
}

export function TranslationScene() {
  const template = useStore((s) => s.template);
  const mrna = useMemo(() => transcribe(template), [template]);
  const currentCodon = useStore((s) => Math.floor(s.progress));

  return (
    <>
      <Ticker />
      <LinearMRNA mrna={mrna} highlightCodon={currentCodon} />
      <Ribosome />
      <TransferRNA />
      <Polypeptide />
    </>
  );
}
