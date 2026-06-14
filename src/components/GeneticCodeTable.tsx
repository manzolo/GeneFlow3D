import { useState } from 'react';
import { useT } from '../i18n/translations';
import {
  ALL_CODONS,
  codonToAmino,
  aminoColor,
  aminoName,
  aminoCategory,
  codonsForAmino,
} from '../biology/genetics';
import { useStore } from '../state/store';

/** Tabella interattiva dei 64 codoni dell'mRNA. */
export function GeneticCodeTable() {
  const t = useT();
  const lang = useStore((s) => s.lang);
  const [selected, setSelected] = useState<string | null>('AUG'); // AUG = start (Met)

  const aa = selected ? codonToAmino(selected) : null;

  return (
    <div className="panel code-panel">
      <div className="code-hint">{t('code.instructions')}</div>

      <div className="codon-grid">
        {ALL_CODONS.map((codon) => {
          const a = codonToAmino(codon);
          return (
            <button
              key={codon}
              className={`codon-cell${selected === codon ? ' sel' : ''}`}
              style={{ background: aminoColor(a) }}
              onClick={() => setSelected(codon)}
            >
              <span className="cc-codon">{codon}</span>
              <span className="cc-aa">{a === '*' ? '■' : a}</span>
            </button>
          );
        })}
      </div>

      {selected && aa && (
        <div className="codon-detail">
          <div className="cd-head">
            <span className="cd-codon mono">{selected}</span>
            <span className="cd-dot" style={{ background: aminoColor(aa) }} />
            <span className="cd-name">
              {t('code.aminoAcid')}: <b>{aminoName(aa, lang)}</b> ({aa === '*' ? 'Stop' : aa})
            </span>
          </div>
          <div className="cd-cat">{t(`cat.${aminoCategory(aa)}`)}</div>
          <div className="cd-syn">
            <span className="dim">{t('code.encodedBy')}:</span>{' '}
            {codonsForAmino(aa).map((c) => (
              <button
                key={c}
                className={`syn${c === selected ? ' sel' : ''}`}
                onClick={() => setSelected(c)}
              >
                {c}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
