import { useStore } from '../state/store';
import { useT } from '../i18n/translations';
import {
  RNA_COLORS,
  transcribe,
  translate,
  aminoColor,
  codonToAmino,
  aminoName,
} from '../biology/genetics';
import type { DNAForm } from '../biology/helix';
import type { Mode } from '../state/store';

const TABS: { mode: Mode; key: string }[] = [
  { mode: 'explore', key: 'tab.explore' },
  { mode: 'transcription', key: 'tab.transcription' },
  { mode: 'translation', key: 'tab.translation' },
  { mode: 'code', key: 'tab.code' },
  { mode: 'compare', key: 'tab.compare' },
];

const FORMS: DNAForm[] = ['B', 'A', 'Z'];

export function Controls() {
  const t = useT();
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
  const isPlayback = mode === 'transcription' || mode === 'translation';
  const total = isTranscription ? mrna.length : residues.length;

  return (
    <div className="panel controls">
      <div className="tabs">
        {TABS.map((tab) => (
          <button
            key={tab.mode}
            className={mode === tab.mode ? 'active' : ''}
            onClick={() => setMode(tab.mode)}
          >
            {t(tab.key)}
          </button>
        ))}
      </div>

      {mode === 'explore' && <FormSelector />}

      {isPlayback && (
        <>
          <div className="btn-row">
            <button onClick={() => step(-1)} title="−1">⏮</button>
            <button className="primary" onClick={toggle}>
              {playing ? t('ctrl.pause') : t('ctrl.play')}
            </button>
            <button onClick={() => step(1)} title="+1">⏭</button>
            <button onClick={reset} title="reset">⟲</button>
          </div>

          <label className="speed">
            {t('ctrl.speed')}: {speed.toFixed(1)}{' '}
            {isTranscription ? t('unit.bases') : t('unit.codons')}/s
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
            {done} / {total} {isTranscription ? t('label.mrna') : t('label.protein')}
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

function FormSelector() {
  const t = useT();
  const dnaForm = useStore((s) => s.dnaForm);
  const setDnaForm = useStore((s) => s.setDnaForm);

  return (
    <div className="form-selector">
      <div className="fs-row">
        <span className="fs-label">{t('form.label')}:</span>
        {FORMS.map((f) => (
          <button
            key={f}
            className={dnaForm === f ? 'active' : ''}
            onClick={() => setDnaForm(f)}
          >
            {t(`form.${f}.name`)}
          </button>
        ))}
      </div>
      <div className="fs-desc">{t(`form.${dnaForm}.desc`)}</div>
      <div className="fs-desc dim">{t('form.grooves')}</div>
    </div>
  );
}

function TranscriptionReadout({ mrna, done }: { mrna: ReturnType<typeof transcribe>; done: number }) {
  const t = useT();
  const lang = useStore((s) => s.lang);
  const built = mrna.slice(0, done);
  const currentCodonStart = Math.floor(done / 3) * 3;

  return (
    <>
      <div className="seq mono">
        {built.length === 0 && <span className="dim">{t('ctrl.start.transcription')}</span>}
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
              {t('label.codon')} <b className="mono">{codon}</b> → <b>{aminoName(aa, lang)}</b> ({aa})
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
  const t = useT();
  const lang = useStore((s) => s.lang);
  const current = residues[done];
  return (
    <>
      <div className="seq mono">
        {done === 0 && <span className="dim">{t('ctrl.start.translation')}</span>}
        {residues.slice(0, done).map((r, i) => (
          <span key={i} style={{ color: aminoColor(r.aa) }}>
            {r.aa === '*' ? '■' : r.aa}
          </span>
        ))}
      </div>
      {current && (
        <div className="codon-info">
          {t('label.codon')} <b className="mono">{current.codon}</b> →{' '}
          <b>{aminoName(current.aa, lang)}</b> ({current.aa})
        </div>
      )}
    </>
  );
}
