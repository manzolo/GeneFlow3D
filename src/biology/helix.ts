import * as THREE from 'three';

// ============================================================================
//  Geometria condivisa dell'elica (DNA, polimerasi, mRNA restano allineati).
//
//  Le tre forme canoniche della doppia elica:
//   - B-DNA: destrorsa, ~10.5 bp/giro, la forma fisiologica più comune.
//   - A-DNA: destrorsa, più larga e compatta (~11 bp/giro), tipica in disidratazione/ibridi RNA.
//   - Z-DNA: SINISTRORSA, sottile, ~12 bp/giro, zig-zag.
//
//  `minorOffset` è l'angolo fra i due filamenti: essendo ≠ 180°, divide la
//  circonferenza in due archi disuguali → solco minore e solco maggiore.
// ============================================================================

export type DNAForm = 'B' | 'A' | 'Z';

export type FormParams = {
  rise: number; // avanzamento verticale per coppia di basi
  twist: number; // rotazione (rad) per passo
  radius: number; // raggio dell'elica
  minorOffset: number; // angolo fra i due filamenti (rad), genera i solchi
  handed: 1 | -1; // 1 = destrorsa, -1 = sinistrorsa (Z)
};

export const FORMS: Record<DNAForm, FormParams> = {
  B: { rise: 0.7, twist: (2 * Math.PI) / 10.5, radius: 3.2, minorOffset: 2.4, handed: 1 },
  A: { rise: 0.52, twist: (2 * Math.PI) / 11, radius: 3.9, minorOffset: 1.7, handed: 1 },
  Z: { rise: 0.78, twist: (2 * Math.PI) / 12, radius: 2.7, minorOffset: 2.9, handed: -1 },
};

// Costanti B-DNA usate dalle scene che non cambiano forma (trascrizione, traduzione).
export const RISE = FORMS.B.rise;

/** Altezza totale per una sequenza di n basi nella forma data. */
export function helixHeight(n: number, form: DNAForm = 'B'): number {
  return n * FORMS[form].rise;
}

/** Coordinata Y (centrata sull'origine) della base di indice i. */
export function helixY(i: number, n: number, form: DNAForm = 'B'): number {
  return i * FORMS[form].rise - helixHeight(n, form) / 2;
}

/**
 * Posizione 3D di una base.
 * strand 0 = filamento codificante, strand 1 = filamento stampo.
 * `open` (0..1) allontana radialmente i filamenti (bolla di trascrizione).
 */
export function strandPoint(
  i: number,
  n: number,
  strand: 0 | 1,
  open = 0,
  form: DNAForm = 'B',
): THREE.Vector3 {
  const f = FORMS[form];
  const y = helixY(i, n, form);
  const baseAngle = i * f.twist * f.handed;
  const angle = baseAngle + (strand === 1 ? f.minorOffset : 0);
  const r = f.radius * (1 + open * 0.9);
  return new THREE.Vector3(Math.cos(angle) * r, y, Math.sin(angle) * r);
}
