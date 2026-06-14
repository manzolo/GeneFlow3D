import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { useStore } from '../state/store';
import { useT } from '../i18n/translations';
import {
  SPECIES,
  speciesCoding,
  complement,
  transcribe,
  translate,
  aminoColor,
  COMPARE_GENE_NAME,
  type SpeciesId,
} from '../biology/genetics';
import { DNAHelix } from './DNAHelix';

/** Indici dei nucleotidi che differiscono fra le due sequenze. */
function diffIndices(a: ReturnType<typeof speciesCoding>, b: ReturnType<typeof speciesCoding>): number[] {
  const out: number[] = [];
  const len = Math.min(a.length, b.length);
  for (let i = 0; i < len; i++) if (a[i] !== b[i]) out.push(i);
  return out;
}

function proteinOf(coding: ReturnType<typeof speciesCoding>) {
  return translate(transcribe(complement(coding)));
}

/** Scena 3D: due eliche affiancate che ruotano in sincrono. */
export function SpeciesComparisonScene() {
  const speciesA = useStore((s) => s.speciesA);
  const speciesB = useStore((s) => s.speciesB);
  const group = useRef<THREE.Group>(null);

  const codingA = speciesCoding(speciesA);
  const codingB = speciesCoding(speciesB);
  const diffs = useMemo(() => diffIndices(codingA, codingB), [codingA, codingB]);

  useFrame((_, dt) => {
    if (group.current) group.current.rotation.y += dt * 0.15;
  });

  return (
    <group ref={group}>
      <group position={[-7, 0, 0]}>
        <DNAHelix sequence={codingA} marks={diffs} form="B" />
      </group>
      <group position={[7, 0, 0]}>
        <DNAHelix sequence={codingB} marks={diffs} form="B" />
      </group>
    </group>
  );
}

/** Pannello HTML: selezione specie, differenze e proteine risultanti. */
export function SpeciesComparisonPanel() {
  const t = useT();
  const speciesA = useStore((s) => s.speciesA);
  const speciesB = useStore((s) => s.speciesB);
  const setSpeciesA = useStore((s) => s.setSpeciesA);
  const setSpeciesB = useStore((s) => s.setSpeciesB);

  const codingA = speciesCoding(speciesA);
  const codingB = speciesCoding(speciesB);
  const diffs = diffIndices(codingA, codingB);
  const identity = Math.round((1 - diffs.length / codingA.length) * 100);

  const protA = proteinOf(codingA);
  const protB = proteinOf(codingB);
  const sameProtein = protA.every((r, i) => r.aa === protB[i]?.aa);

  return (
    <div className="panel compare-panel">
      <div className="cmp-gene">{COMPARE_GENE_NAME}</div>

      <div className="cmp-selectors">
        <SpeciesSelect label={t('cmp.speciesA')} value={speciesA} onChange={setSpeciesA} />
        <SpeciesSelect label={t('cmp.speciesB')} value={speciesB} onChange={setSpeciesB} />
      </div>

      <div className="cmp-stats">
        {t('cmp.differences')}: <b>{diffs.length}</b> / {codingA.length} nt · {identity}%{' '}
        {t('cmp.identity')}
      </div>

      <ProteinRow label="A" protein={protA} other={protB} />
      <ProteinRow label="B" protein={protB} other={protA} />

      <div className={`cmp-verdict ${sameProtein ? 'ok' : 'diff'}`}>
        {sameProtein ? t('cmp.sameProtein') : t('cmp.diffProtein')}
      </div>
    </div>
  );
}

function SpeciesSelect({
  label,
  value,
  onChange,
}: {
  label: string;
  value: SpeciesId;
  onChange: (id: SpeciesId) => void;
}) {
  const t = useT();
  return (
    <label className="cmp-select">
      {label}
      <select value={value} onChange={(e) => onChange(e.target.value as SpeciesId)}>
        {SPECIES.map((s) => (
          <option key={s.id} value={s.id}>
            {t(`sp.${s.id}`)}
          </option>
        ))}
      </select>
    </label>
  );
}

function ProteinRow({
  label,
  protein,
  other,
}: {
  label: string;
  protein: ReturnType<typeof proteinOf>;
  other: ReturnType<typeof proteinOf>;
}) {
  const t = useT();
  return (
    <div className="cmp-protein">
      <span className="dim">{t('cmp.protein')} {label}:</span>{' '}
      <span className="mono">
        {protein.map((r, i) => {
          const differs = other[i]?.aa !== r.aa;
          return (
            <span
              key={i}
              style={{ color: aminoColor(r.aa) }}
              className={differs ? 'res-diff' : ''}
            >
              {r.aa === '*' ? '■' : r.aa}
            </span>
          );
        })}
      </span>
    </div>
  );
}
