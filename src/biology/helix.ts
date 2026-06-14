import * as THREE from 'three';

// ============================================================================
//  Geometria condivisa dell'elica: usata da DNA, polimerasi e mRNA così che
//  tutto resti perfettamente allineato.
// ============================================================================

export const RISE = 0.7; // distanza verticale fra coppie di basi
export const TWIST = 0.6; // rotazione (rad) per passo (~10.5 bp/giro)
export const RADIUS = 3.2; // raggio dell'elica

/** Altezza totale per una sequenza di n basi. */
export function helixHeight(n: number): number {
  return n * RISE;
}

/** Coordinata Y (centrata sull'origine) della base di indice i. */
export function helixY(i: number, n: number): number {
  return i * RISE - helixHeight(n) / 2;
}

/**
 * Posizione 3D di una base.
 * strand 0 = filamento codificante, strand 1 = filamento stampo (opposto).
 * `open` (0..1) allontana radialmente i filamenti per simulare la bolla di trascrizione.
 */
export function strandPoint(i: number, n: number, strand: 0 | 1, open = 0): THREE.Vector3 {
  const y = helixY(i, n);
  const angle = i * TWIST + (strand === 1 ? Math.PI : 0);
  const r = RADIUS * (1 + open * 0.9);
  return new THREE.Vector3(Math.cos(angle) * r, y, Math.sin(angle) * r);
}
