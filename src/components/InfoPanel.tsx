import { useStore } from '../state/store';
import { useT } from '../i18n/translations';
import { DEMO_GENE } from '../biology/genetics';

export function InfoPanel() {
  const t = useT();
  const mode = useStore((s) => s.mode);

  return (
    <div className="panel info">
      <h1>{t('app.title')}</h1>
      <h2>{t(`info.${mode}.title`)}</h2>
      <p>{t(`info.${mode}.body`)}</p>
      {mode !== 'compare' && (
        <div className="gene-tag">
          {t('gene.label')}: <b>{DEMO_GENE.name}</b>
        </div>
      )}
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
