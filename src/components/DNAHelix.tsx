import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { DNA_COLORS, DNA_COMPLEMENT, type DNABase } from '../biology/genetics';
import { strandPoint, type DNAForm } from '../biology/helix';

type Props = {
  /** Filamento codificante (sense). */
  sequence: DNABase[];
  /** Indice (float) attorno a cui aprire la bolla di trascrizione; assente = elica chiusa. */
  bubbleAt?: number;
  /** Ampiezza (in basi) della bolla aperta. */
  bubbleWidth?: number;
  /** Ruota lentamente da sola (modalità esplorazione). */
  autoRotate?: boolean;
  /** Forma della doppia elica (B di default). */
  form?: DNAForm;
  /** Indici delle basi da evidenziare (es. differenze nel confronto). */
  marks?: number[];
};

// Quanto si separano i filamenti per ogni base, in funzione della bolla.
function openFactor(i: number, center: number | undefined, halfWidth: number): number {
  if (center === undefined) return 0;
  const d = Math.abs(i - center);
  return Math.max(0, 1 - d / halfWidth);
}

export function DNAHelix({
  sequence,
  bubbleAt,
  bubbleWidth = 5,
  autoRotate = false,
  form = 'B',
  marks,
}: Props) {
  const group = useRef<THREE.Group>(null);
  const n = sequence.length;
  const halfWidth = bubbleWidth / 2;
  const highlight = bubbleAt !== undefined ? Math.round(bubbleAt) : -1;
  const markSet = useMemo(() => new Set(marks ?? []), [marks]);

  const rungs = useMemo(() => {
    return sequence.map((base, i) => ({
      i,
      base,
      comp: DNA_COMPLEMENT[base],
    }));
  }, [sequence]);

  useFrame((_, delta) => {
    if (autoRotate && group.current) group.current.rotation.y += delta * 0.2;
  });

  return (
    <group ref={group}>
      {rungs.map((r) => {
        const open = openFactor(r.i, bubbleAt, halfWidth);
        const a = strandPoint(r.i, n, 0, open, form);
        const b = strandPoint(r.i, n, 1, open, form);
        const isCurrent = r.i === highlight;
        const isMarked = markSet.has(r.i);
        const scale = isCurrent || isMarked ? 1.5 : 1;
        const emissive = isCurrent || isMarked ? 1.1 : 0.45;
        return (
          <group key={r.i}>
            <mesh position={a} scale={scale}>
              <sphereGeometry args={[0.45, 24, 24]} />
              <meshStandardMaterial
                color={DNA_COLORS[r.base]}
                emissive={DNA_COLORS[r.base]}
                emissiveIntensity={emissive}
                roughness={0.3}
                metalness={0.1}
              />
            </mesh>
            <mesh position={b} scale={scale}>
              <sphereGeometry args={[0.45, 24, 24]} />
              <meshStandardMaterial
                color={DNA_COLORS[r.comp]}
                emissive={DNA_COLORS[r.comp]}
                emissiveIntensity={emissive}
                roughness={0.3}
                metalness={0.1}
              />
            </mesh>
            {/* Anello bianco sulle basi marcate (differenze fra specie). */}
            {isMarked && (
              <mesh position={a}>
                <torusGeometry args={[0.7, 0.06, 8, 24]} />
                <meshBasicMaterial color="#ffffff" />
              </mesh>
            )}
            {/* Il legame idrogeno svanisce quando la bolla apre i filamenti. */}
            {open < 0.95 && <Bond from={a} to={b} opacity={1 - open} />}
          </group>
        );
      })}
      <Backbone sequence={sequence} bubbleAt={bubbleAt} halfWidth={halfWidth} strand={0} form={form} color="#5fa8ff" />
      <Backbone sequence={sequence} bubbleAt={bubbleAt} halfWidth={halfWidth} strand={1} form={form} color="#ff7eb6" />
    </group>
  );
}

function Bond({ from, to, opacity }: { from: THREE.Vector3; to: THREE.Vector3; opacity: number }) {
  const { position, quaternion, length } = useMemo(() => {
    const dir = new THREE.Vector3().subVectors(to, from);
    const len = dir.length();
    const mid = from.clone().add(to).multiplyScalar(0.5);
    const quat = new THREE.Quaternion().setFromUnitVectors(
      new THREE.Vector3(0, 1, 0),
      dir.clone().normalize(),
    );
    return { position: mid, quaternion: quat, length: len };
  }, [from, to]);

  return (
    <mesh position={position} quaternion={quaternion}>
      <cylinderGeometry args={[0.08, 0.08, length, 8]} />
      <meshStandardMaterial color="#9fb3c8" roughness={0.5} transparent opacity={opacity} />
    </mesh>
  );
}

function Backbone({
  sequence,
  bubbleAt,
  halfWidth,
  strand,
  form,
  color,
}: {
  sequence: DNABase[];
  bubbleAt?: number;
  halfWidth: number;
  strand: 0 | 1;
  form: DNAForm;
  color: string;
}) {
  const geometry = useMemo(() => {
    const n = sequence.length;
    if (n < 2) return null;
    const points = sequence.map((_, i) =>
      strandPoint(i, n, strand, openFactor(i, bubbleAt, halfWidth), form),
    );
    const curve = new THREE.CatmullRomCurve3(points);
    return new THREE.TubeGeometry(curve, n * 6, 0.18, 8, false);
  }, [sequence, bubbleAt, halfWidth, strand, form]);

  if (!geometry) return null;
  return (
    <mesh geometry={geometry}>
      <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.3} roughness={0.4} />
    </mesh>
  );
}
