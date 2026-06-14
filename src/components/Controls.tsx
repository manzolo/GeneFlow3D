import { useStore } from '../state/store';
import {
  RNA_COLORS,
  transcribe,
  translate,
  aminoColor,
  codonToAmino,
  AMINO_ACID_NAMES,
} from '../biology/genetics';

export function Controls() {
  const mode = useStore((s) => s.mode);
  const playing = useStore((s) => s.playing);
  const speed = useStore((s) => s.speed);
  const progress = useStore((s) => s.progress);
  const template = useStore((s) => s.template);

  const setMode = useStore((s) => s.setMode);
  const toggle = useStore((s) => s.toggle);
  const reset = useStore((s) => s.reset);
  const step = useStore((s) => s.step);
  const setSpeed = useStore((s) => s.setSpeed);

  const done = Math.floor(progress);
  const mrna = transcribe(template);
  const residues = translate(mrna);

  const isTranscription = mode === 'transcription';
  const total = isTranscription ? mrna.length : residues.length;

  return (
    <div className="panel controls">
      <div className="tabs">
        <button className={mode === 'explore' ? 'active' : ''} onClick={() => setMode('explore')}>
          🧬 Esplora
        </button>
        <button
          className={mode === 'transcription' ? 'active' : ''}
          onClick={() => setMode('transcription')}
        >
          ✍️ Trascrizione
        </button>
        <button
          className={mode === 'translation' ? 'active' : ''}
          onClick={() => setMode('translation')}
        >
          🧫 Traduzione
        </button>
      </div>

      {mode !== 'explore' && (
        <>
          <div className="btn-row">
            <button onClick={() => step(-1)} title="Indietro">⏮</button>
            <button className="primary" onClick={toggle}>
              {playing ? '⏸ Pausa' : '▶ Play'}
            </button>
            <button onClick={() => step(1)} title="Avanti">⏭</button>
            <button onClick={reset} title="Riavvia">⟲</button>
          </div>

          <label className="speed">
            Velocità: {speed.toFixed(1)} {isTranscription ? 'basi' : 'codoni'}/s
            <input
              type="range"
              min={0.5}
              max={8}
              step={0.5}
              value={speed}
              onChange={(e) => setSpeed(parseFloat(e.target.value))}
            />
          </label>

          <div className="progress">
            <div className="progress-bar" style={{ width: `${(progress / total) * 100}%` }} />
          </div>
          <div className="progress-label">
            {done} / {total} {isTranscription ? 'nucleotidi · mRNA' : 'amminoacidi · proteina'}
          </div>

          {isTranscription ? (
            <TranscriptionReadout mrna={mrna} done={done} />
          ) : (
            <TranslationReadout residues={residues} done={done} />
          )}
        </>
      )}
    </div>
  );
}

function TranscriptionReadout({ mrna, done }: { mrna: ReturnType<typeof transcribe>; done: number }) {
  const built = mrna.slice(0, done);
  const currentCodonStart = Math.floor(done / 3) * 3;

  return (
    <>
      <div className="seq mono">
        {built.length === 0 && <span className="dim">— inizia la trascrizione —</span>}
        {built.map((b, i) => (
          <span
            key={i}
            style={{ color: RNA_COLORS[b] }}
            className={i >= currentCodonStart ? 'codon-current' : ''}
          >
            {b}
          </span>
        ))}
      </div>
      {built.length >= currentCodonStart + 3 &&
        (() => {
          const codon = built.slice(currentCodonStart, currentCodonStart + 3).join('');
          const aa = codonToAmino(codon);
          return (
            <div className="codon-info">
              Codone <b className="mono">{codon}</b> → <b>{AMINO_ACID_NAMES[aa] ?? aa}</b> ({aa})
            </div>
          );
        })()}
    </>
  );
}

function TranslationReadout({
  residues,
  done,
}: {
  residues: ReturnType<typeof translate>;
  done: number;
}) {
  const current = residues[done];
  return (
    <>
      <div className="seq mono">
        {done === 0 && <span className="dim">— inizia la traduzione —</span>}
        {residues.slice(0, done).map((r, i) => (
          <span key={i} style={{ color: aminoColor(r.aa) }}>
            {r.aa === '*' ? '■' : r.aa}
          </span>
        ))}
      </div>
      {current && (
        <div className="codon-info">
          Codone <b className="mono">{current.codon}</b> →{' '}
          <b>{AMINO_ACID_NAMES[current.aa] ?? current.aa}</b> ({current.aa})
        </div>
      )}
    </>
  );
}
