import { useState } from 'react';
import { useT } from '../i18n/translations';

// Fonti dei dati biologici usati nel progetto.
const SOURCES = [
  { label: 'NCBI GenBank — sequenze geniche (es. HBB / β-globina)', url: 'https://www.ncbi.nlm.nih.gov/gene' },
  { label: 'UniProt — sequenze proteiche', url: 'https://www.uniprot.org/' },
  { label: 'NCBI — The Genetic Codes (tabella standard dei codoni)', url: 'https://www.ncbi.nlm.nih.gov/Taxonomy/Utils/wprintgc.cgi' },
  { label: 'RCSB PDB — strutture 3D di acidi nucleici e proteine', url: 'https://www.rcsb.org/' },
];

/** Pulsante + pannello modale con ringraziamenti e fonti. */
export function Credits() {
  const t = useT();
  const [open, setOpen] = useState(false);

  return (
    <>
      <button className="credits-btn" onClick={() => setOpen(true)} title={t('credits.open')}>
        ⓘ {t('credits.open')}
      </button>

      {open && (
        <div className="modal-backdrop" onClick={() => setOpen(false)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <h2>{t('credits.title')}</h2>

            <div className="credit-block">
              <div className="credit-role">{t('credits.thanks')}</div>
              <div className="credit-name">🧬 {t('credits.thanksName')}</div>
              <div className="credit-detail">{t('credits.thanksRole')}</div>
            </div>

            <h3>{t('credits.sources')}</h3>
            <ul className="sources">
              {SOURCES.map((s) => (
                <li key={s.url}>
                  <a href={s.url} target="_blank" rel="noopener noreferrer">
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>

            <button className="modal-close" onClick={() => setOpen(false)}>
              {t('credits.close')}
            </button>
          </div>
        </div>
      )}
    </>
  );
}
