// Layout dell'mRNA "disteso" usato nella scena di traduzione.

export const NT_SPACING = 0.85; // distanza fra nucleotidi lungo X
export const EXIT_Y = 2.8; // altezza del tunnel di uscita del ribosoma

/** Coordinata X del nucleotide j (mRNA centrato sull'origine). */
export function ntX(j: number, n: number): number {
  return (j - (n - 1) / 2) * NT_SPACING;
}

/** Lieve ondulazione verticale dell'mRNA. */
export function ntY(j: number): number {
  return Math.sin(j * 0.5) * 0.25;
}

/** X del centro del codone, dato l'avanzamento espresso in nucleotidi (float). */
export function codonCenterX(nucleotideFloat: number, n: number): number {
  return (nucleotideFloat + 1 - (n - 1) / 2) * NT_SPACING;
}
