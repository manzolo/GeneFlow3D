import { useStore } from '../state/store';

/** Selettore lingua con bandierine (IT default / EN). */
export function LangToggle() {
  const lang = useStore((s) => s.lang);
  const setLang = useStore((s) => s.setLang);

  return (
    <div className="lang-toggle">
      <button
        className={lang === 'it' ? 'active' : ''}
        onClick={() => setLang('it')}
        title="Italiano"
        aria-label="Italiano"
      >
        🇮🇹
      </button>
      <button
        className={lang === 'en' ? 'active' : ''}
        onClick={() => setLang('en')}
        title="English"
        aria-label="English"
      >
        🇬🇧
      </button>
    </div>
  );
}
