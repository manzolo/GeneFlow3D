import { useStore } from '../state/store';

export type Lang = 'it' | 'en';

type Dict = Record<string, string>;

export const translations: Record<Lang, Dict> = {
  it: {
    'app.title': 'GeneFlow 3D',
    'gene.label': 'Gene',

    'tab.explore': '🧬 Esplora',
    'tab.transcription': '✍️ Trascrizione',
    'tab.translation': '🧫 Traduzione',
    'tab.code': '📋 Codice',
    'tab.compare': '⚖️ Confronto',

    'info.explore.title': 'Doppia elica del DNA',
    'info.explore.body':
      'Esplora liberamente la molecola. Trascina per ruotare, scorri per zoomare. Le basi sono appaiate secondo Watson-Crick: A-T e G-C.',
    'info.transcription.title': 'Trascrizione',
    'info.transcription.body':
      'La RNA polimerasi apre la doppia elica e legge il filamento stampo (3′→5′), sintetizzando un mRNA complementare (5′→3′). La timina (T) è sostituita dall’uracile (U).',
    'info.translation.title': 'Traduzione',
    'info.translation.body':
      'Il ribosoma scorre l’mRNA leggendolo a triplette (codoni). Ogni tRNA, con l’anticodone complementare, porta l’amminoacido corrispondente: la catena polipeptidica cresce e si ripiega.',
    'info.code.title': 'Codice genetico',
    'info.code.body':
      'I 64 codoni dell’mRNA e gli amminoacidi che codificano. Clicca un codone per i dettagli. Il codice è ridondante: più codoni codificano lo stesso amminoacido.',
    'info.compare.title': 'Confronto tra specie',
    'info.compare.body':
      'Lo stesso gene in specie diverse. Le basi evidenziate differiscono fra le due specie selezionate. Nota le mutazioni sinonime (stessa proteina) e non-sinonime (proteina diversa).',

    'ctrl.play': '▶ Play',
    'ctrl.pause': '⏸ Pausa',
    'ctrl.speed': 'Velocità',
    'unit.bases': 'basi',
    'unit.codons': 'codoni',
    'ctrl.start.transcription': '— inizia la trascrizione —',
    'ctrl.start.translation': '— inizia la traduzione —',
    'label.mrna': 'nucleotidi · mRNA',
    'label.protein': 'amminoacidi · proteina',
    'label.codon': 'Codone',

    'code.instructions': 'Clicca un codone per vederne l’amminoacido.',
    'code.aminoAcid': 'Amminoacido',
    'code.encodedBy': 'Codoni sinonimi',
    'code.selectHint': 'Seleziona un codone…',

    'cat.hydrophobic': 'Idrofobico',
    'cat.polar': 'Polare',
    'cat.acidic': 'Acido',
    'cat.basic': 'Basico',
    'cat.stop': 'Stop',

    'cmp.speciesA': 'Specie A',
    'cmp.speciesB': 'Specie B',
    'cmp.differences': 'Differenze',
    'cmp.identity': 'identità',
    'cmp.protein': 'Proteina',
    'cmp.sameProtein': 'Stessa proteina (mutazioni sinonime)',
    'cmp.diffProtein': 'Proteina diversa (mutazioni non-sinonime)',

    'sp.human': 'Umano',
    'sp.mouse': 'Topo',
    'sp.bacterium': 'Batterio',
    'sp.plant': 'Pianta',

    'form.label': 'Forma dell’elica',
    'form.B.name': 'B-DNA',
    'form.B.desc': 'Destrorsa, ~10,5 bp/giro — la forma fisiologica.',
    'form.A.name': 'A-DNA',
    'form.A.desc': 'Destrorsa, più larga e compatta (~11 bp/giro).',
    'form.Z.name': 'Z-DNA',
    'form.Z.desc': 'Sinistrorsa, sottile, a zig-zag (~12 bp/giro).',
    'form.grooves': 'I due filamenti formano un solco maggiore e uno minore.',

    'credits.title': 'Crediti & Fonti',
    'credits.thanks': 'Consulenza biologica',
    'credits.thanksName': 'Giada Magni',
    'credits.thanksRole': 'biologa presso il CNR-IFAC — per le preziosissime informazioni scientifiche 🧬',
    'credits.sources': 'Fonti dei dati',
    'credits.close': 'Chiudi',
    'credits.open': 'Crediti & fonti',
  },
  en: {
    'app.title': 'GeneFlow 3D',
    'gene.label': 'Gene',

    'tab.explore': '🧬 Explore',
    'tab.transcription': '✍️ Transcription',
    'tab.translation': '🧫 Translation',
    'tab.code': '📋 Code',
    'tab.compare': '⚖️ Compare',

    'info.explore.title': 'DNA double helix',
    'info.explore.body':
      'Explore the molecule freely. Drag to rotate, scroll to zoom. Bases pair following Watson-Crick rules: A-T and G-C.',
    'info.transcription.title': 'Transcription',
    'info.transcription.body':
      'RNA polymerase opens the double helix and reads the template strand (3′→5′), synthesizing a complementary mRNA (5′→3′). Thymine (T) is replaced by uracil (U).',
    'info.translation.title': 'Translation',
    'info.translation.body':
      'The ribosome scans the mRNA reading it in triplets (codons). Each tRNA, with its complementary anticodon, brings the matching amino acid: the polypeptide chain grows and folds.',
    'info.code.title': 'Genetic code',
    'info.code.body':
      'The 64 mRNA codons and the amino acids they encode. Click a codon for details. The code is redundant: several codons encode the same amino acid.',
    'info.compare.title': 'Species comparison',
    'info.compare.body':
      'The same gene across different species. Highlighted bases differ between the two selected species. Note synonymous (same protein) vs non-synonymous (different protein) mutations.',

    'ctrl.play': '▶ Play',
    'ctrl.pause': '⏸ Pause',
    'ctrl.speed': 'Speed',
    'unit.bases': 'bases',
    'unit.codons': 'codons',
    'ctrl.start.transcription': '— start transcription —',
    'ctrl.start.translation': '— start translation —',
    'label.mrna': 'nucleotides · mRNA',
    'label.protein': 'amino acids · protein',
    'label.codon': 'Codon',

    'code.instructions': 'Click a codon to see its amino acid.',
    'code.aminoAcid': 'Amino acid',
    'code.encodedBy': 'Synonymous codons',
    'code.selectHint': 'Select a codon…',

    'cat.hydrophobic': 'Hydrophobic',
    'cat.polar': 'Polar',
    'cat.acidic': 'Acidic',
    'cat.basic': 'Basic',
    'cat.stop': 'Stop',

    'cmp.speciesA': 'Species A',
    'cmp.speciesB': 'Species B',
    'cmp.differences': 'Differences',
    'cmp.identity': 'identity',
    'cmp.protein': 'Protein',
    'cmp.sameProtein': 'Same protein (synonymous mutations)',
    'cmp.diffProtein': 'Different protein (non-synonymous mutations)',

    'sp.human': 'Human',
    'sp.mouse': 'Mouse',
    'sp.bacterium': 'Bacterium',
    'sp.plant': 'Plant',

    'form.label': 'Helix form',
    'form.B.name': 'B-DNA',
    'form.B.desc': 'Right-handed, ~10.5 bp/turn — the physiological form.',
    'form.A.name': 'A-DNA',
    'form.A.desc': 'Right-handed, wider and more compact (~11 bp/turn).',
    'form.Z.name': 'Z-DNA',
    'form.Z.desc': 'Left-handed, thin, zig-zag (~12 bp/turn).',
    'form.grooves': 'The two strands form a major and a minor groove.',

    'credits.title': 'Credits & Sources',
    'credits.thanks': 'Biology advisor',
    'credits.thanksName': 'Giada Magni',
    'credits.thanksRole': 'biologist at CNR-IFAC — for the invaluable scientific guidance 🧬',
    'credits.sources': 'Data sources',
    'credits.close': 'Close',
    'credits.open': 'Credits & sources',
  },
};

/** Hook: restituisce la funzione di traduzione per la lingua corrente. */
export function useT(): (key: string) => string {
  const lang = useStore((s) => s.lang);
  return (key: string) => translations[lang][key] ?? translations.it[key] ?? key;
}
