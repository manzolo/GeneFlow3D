// ============================================================================
//  Modello dei dati biologici: basi, complementarità, trascrizione, codoni.
// ============================================================================

export type DNABase = 'A' | 'T' | 'G' | 'C';
export type RNABase = 'A' | 'U' | 'G' | 'C';

// Colori delle basi (convenzione del progetto, vedi index.css).
export const DNA_COLORS: Record<DNABase, string> = {
  A: '#2ecc71', // Adenina  -> verde
  T: '#e74c3c', // Timina   -> rosso
  G: '#f1c40f', // Guanina  -> giallo
  C: '#3498db', // Citosina -> blu
};

// L'uracile (sostituisce la timina nell'RNA) lo coloriamo arancio.
export const RNA_COLORS: Record<RNABase, string> = {
  A: '#2ecc71',
  U: '#e67e22', // Uracile -> arancio
  G: '#f1c40f',
  C: '#3498db',
};

/** Base pairing di Watson-Crick sul DNA: A-T, G-C. */
export const DNA_COMPLEMENT: Record<DNABase, DNABase> = {
  A: 'T',
  T: 'A',
  G: 'C',
  C: 'G',
};

/**
 * Trascrizione: l'mRNA è complementare al filamento stampo (template).
 * A->U, T->A, G->C, C->G. Risulta identico al filamento codificante (con U al posto di T).
 */
const TRANSCRIBE_MAP: Record<DNABase, RNABase> = {
  A: 'U',
  T: 'A',
  G: 'C',
  C: 'G',
};

export function transcribeBase(template: DNABase): RNABase {
  return TRANSCRIBE_MAP[template];
}

/** Dato il filamento stampo, restituisce l'intero mRNA. */
export function transcribe(template: DNABase[]): RNABase[] {
  return template.map(transcribeBase);
}

/** Restituisce il filamento complementare di una sequenza di DNA. */
export function complement(strand: DNABase[]): DNABase[] {
  return strand.map((b) => DNA_COMPLEMENT[b]);
}

/** Converte una stringa in array di basi DNA, ignorando caratteri non validi. */
export function parseDNA(seq: string): DNABase[] {
  return seq
    .toUpperCase()
    .split('')
    .filter((c): c is DNABase => c === 'A' || c === 'T' || c === 'G' || c === 'C');
}

// ----------------------------------------------------------------------------
//  Codice genetico standard (codone mRNA -> amminoacido, codice a 1 lettera).
//  '*' = stop. Usato per evidenziare i codoni e (in futuro) la traduzione.
// ----------------------------------------------------------------------------
export const CODON_TABLE: Record<string, string> = {
  UUU: 'F', UUC: 'F', UUA: 'L', UUG: 'L',
  CUU: 'L', CUC: 'L', CUA: 'L', CUG: 'L',
  AUU: 'I', AUC: 'I', AUA: 'I', AUG: 'M',
  GUU: 'V', GUC: 'V', GUA: 'V', GUG: 'V',
  UCU: 'S', UCC: 'S', UCA: 'S', UCG: 'S',
  CCU: 'P', CCC: 'P', CCA: 'P', CCG: 'P',
  ACU: 'T', ACC: 'T', ACA: 'T', ACG: 'T',
  GCU: 'A', GCC: 'A', GCA: 'A', GCG: 'A',
  UAU: 'Y', UAC: 'Y', UAA: '*', UAG: '*',
  CAU: 'H', CAC: 'H', CAA: 'Q', CAG: 'Q',
  AAU: 'N', AAC: 'N', AAA: 'K', AAG: 'K',
  GAU: 'D', GAC: 'D', GAA: 'E', GAG: 'E',
  UGU: 'C', UGC: 'C', UGA: '*', UGG: 'W',
  CGU: 'R', CGC: 'R', CGA: 'R', CGG: 'R',
  AGU: 'S', AGC: 'S', AGA: 'R', AGG: 'R',
  GGU: 'G', GGC: 'G', GGA: 'G', GGG: 'G',
};

// Nome esteso degli amminoacidi, in italiano e inglese.
export const AMINO_ACID_NAMES: Record<'it' | 'en', Record<string, string>> = {
  it: {
    A: 'Alanina', R: 'Arginina', N: 'Asparagina', D: 'Aspartato',
    C: 'Cisteina', E: 'Glutammato', Q: 'Glutammina', G: 'Glicina',
    H: 'Istidina', I: 'Isoleucina', L: 'Leucina', K: 'Lisina',
    M: 'Metionina', F: 'Fenilalanina', P: 'Prolina', S: 'Serina',
    T: 'Treonina', W: 'Triptofano', Y: 'Tirosina', V: 'Valina',
    '*': 'Stop',
  },
  en: {
    A: 'Alanine', R: 'Arginine', N: 'Asparagine', D: 'Aspartate',
    C: 'Cysteine', E: 'Glutamate', Q: 'Glutamine', G: 'Glycine',
    H: 'Histidine', I: 'Isoleucine', L: 'Leucine', K: 'Lysine',
    M: 'Methionine', F: 'Phenylalanine', P: 'Proline', S: 'Serine',
    T: 'Threonine', W: 'Tryptophan', Y: 'Tyrosine', V: 'Valine',
    '*': 'Stop',
  },
};

export function aminoName(aa: string, lang: 'it' | 'en' = 'it'): string {
  return AMINO_ACID_NAMES[lang][aa] ?? aa;
}

export function codonToAmino(codon: string): string {
  return CODON_TABLE[codon] ?? '?';
}

/** Tutti i 64 codoni dell'mRNA, in ordine U,C,A,G (ordine classico della tabella). */
export const ALL_CODONS: string[] = (() => {
  const order = ['U', 'C', 'A', 'G'];
  const out: string[] = [];
  for (const a of order) for (const b of order) for (const c of order) out.push(a + b + c);
  return out;
})();

/** Codoni che codificano un dato amminoacido (codice 1-lettera). */
export function codonsForAmino(aa: string): string[] {
  return ALL_CODONS.filter((c) => CODON_TABLE[c] === aa);
}

/** Anticodone del tRNA: complementare al codone (letto in antiparallelo). */
const RNA_PAIR: Record<RNABase, RNABase> = { A: 'U', U: 'A', G: 'C', C: 'G' };
export function anticodon(codon: string): string {
  return codon
    .split('')
    .map((b) => RNA_PAIR[b as RNABase] ?? b)
    .join('');
}

export type Residue = { codon: string; aa: string };

/** Traduzione: legge l'mRNA in codoni a partire dall'inizio, fino allo stop. */
export function translate(mrna: RNABase[]): Residue[] {
  const out: Residue[] = [];
  for (let i = 0; i + 3 <= mrna.length; i += 3) {
    const codon = mrna.slice(i, i + 3).join('');
    const aa = codonToAmino(codon);
    out.push({ codon, aa });
    if (aa === '*') break; // codone di stop: termina la sintesi
  }
  return out;
}

// Colore degli amminoacidi per categoria chimica (classificazione didattica).
const AMINO_CATEGORY: Record<string, string> = {
  // idrofobici -> giallo
  A: 'hydrophobic', V: 'hydrophobic', L: 'hydrophobic', I: 'hydrophobic',
  M: 'hydrophobic', F: 'hydrophobic', W: 'hydrophobic', P: 'hydrophobic',
  // polari -> verde
  S: 'polar', T: 'polar', N: 'polar', Q: 'polar', Y: 'polar', C: 'polar', G: 'polar',
  // acidi -> rosso
  D: 'acidic', E: 'acidic',
  // basici -> blu
  K: 'basic', R: 'basic', H: 'basic',
};

export const CATEGORY_COLORS: Record<string, string> = {
  hydrophobic: '#f1c40f',
  polar: '#2ecc71',
  acidic: '#e74c3c',
  basic: '#3498db',
  stop: '#7f8c9b',
};

export function aminoColor(aa: string): string {
  if (aa === '*') return CATEGORY_COLORS.stop;
  return CATEGORY_COLORS[AMINO_CATEGORY[aa]] ?? '#bdc3c7';
}

export type AminoCategory = 'hydrophobic' | 'polar' | 'acidic' | 'basic' | 'stop';

export function aminoCategory(aa: string): AminoCategory {
  if (aa === '*') return 'stop';
  return (AMINO_CATEGORY[aa] as AminoCategory) ?? 'polar';
}

// ----------------------------------------------------------------------------
//  Sequenza demo: inizio del gene della beta-globina umana (HBB), filamento
//  codificante. Inizia col codone AUG (Met). Fonte: NCBI.
// ----------------------------------------------------------------------------
export const DEMO_GENE = {
  name: 'HBB (β-globina)',
  // Filamento codificante (sense), 5' -> 3'.
  coding: parseDNA('ATGGTGCACCTGACTCCTGAGGAGAAGTCTGCC'),
};

// ----------------------------------------------------------------------------
//  Confronto fra specie: stesso tratto del gene (esone 1 di HBB, 11 codoni)
//  in 4 specie. Sequenze didattiche allineate per posizione, che mostrano:
//   - mutazioni sinonime (batterio: proteina identica, codoni diversi)
//   - mutazioni non-sinonime (topo E→D, pianta E→Q al residuo 7)
// ----------------------------------------------------------------------------
export const COMPARE_GENE_NAME = 'HBB (β-globina) — esone 1';

export type SpeciesId = 'human' | 'mouse' | 'bacterium' | 'plant';

export const SPECIES: { id: SpeciesId; coding: DNABase[] }[] = [
  { id: 'human', coding: parseDNA('ATGGTGCACCTGACTCCTGAGGAGAAGTCTGCC') },
  { id: 'mouse', coding: parseDNA('ATGGTGCACCTGACGCCTGATGAGAAGTCTGCC') },
  { id: 'bacterium', coding: parseDNA('ATGGTACATTTAACACCAGAAGAAAAAAGTGCT') },
  { id: 'plant', coding: parseDNA('ATGGTGCATCTCACTCCACAGGAAAAGAGCGCT') },
];

export function speciesCoding(id: SpeciesId): DNABase[] {
  return SPECIES.find((s) => s.id === id)!.coding;
}
