import { useStore } from '../state/store';
import { DEMO_GENE } from '../biology/genetics';

const TEXT = {
  explore: {
    title: 'Doppia elica del DNA',
    body: 'Esplora liberamente la molecola. Trascina per ruotare, scorri per zoomare. Le basi sono appaiate secondo Watson-Crick: A-T e G-C.',
  },
  transcription: {
    title: 'Trascrizione',
    body: 'La RNA polimerasi apre la doppia elica e legge il filamento stampo (3′→5′), sintetizzando un filamento di mRNA complementare (5′→3′). La timina (T) è sostituita dall’uracile (U).',
  },
  translation: {
    title: 'Traduzione',
    body: 'Il ribosoma scorre l’mRNA leggendolo a triplette (codoni). Ogni tRNA, con l’anticodone complementare, porta l’amminoacido corrispondente: la catena polipeptidica cresce ed inizia a ripiegarsi.',
  },
};

export function InfoPanel() {
  const mode = useStore((s) => s.mode);
  const t = TEXT[mode];

  return (
    <div className="panel info">
      <h1>GeneFlow 3D</h1>
      <h2>{t.title}</h2>
      <p>{t.body}</p>
      <div className="gene-tag">Gene: <b>{DEMO_GENE.name}</b></div>
      <div className="legend">
        <span><i className="dot" style={{ background: 'var(--base-a)' }} /> A</span>
        <span><i className="dot" style={{ background: 'var(--base-t)' }} /> T</span>
        <span><i className="dot" style={{ background: 'var(--base-g)' }} /> G</span>
        <span><i className="dot" style={{ background: 'var(--base-c)' }} /> C</span>
        <span><i className="dot" style={{ background: '#e67e22' }} /> U</span>
      </div>
    </div>
  );
}
