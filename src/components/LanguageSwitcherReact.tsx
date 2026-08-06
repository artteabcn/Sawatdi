import { useEffect, useState } from 'react';
import { locales, type Locale } from '../i18n/ui.js';

interface Props {
  current: Locale;
  path: string;            // path WITHOUT the locale prefix, e.g. '/situations'
  labels: Record<Locale, string>;
}

export default function LanguageSwitcher({ current, path, labels }: Props) {
  const [open, setOpen] = useState(false);
  const [value, setValue] = useState<Locale>(current);

  useEffect(() => { setValue(current); }, [current]);

  function choose(next: Locale) {
    setOpen(false);
    if (next === value) return;
    document.cookie = `sawatdi:lang=${next}; path=/; max-age=31536000; samesite=Lax`;
    const p = path.startsWith('/') ? path : '/' + path;
    const target = `/${next}${p === '/' ? '' : p}`;
    window.location.assign(target || `/${next}`);
  }

  return (
    <div className="relative">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={labels[current] ?? 'Language'}
        className="w-9 h-9 rounded-full inline-flex items-center justify-center text-primary hover:bg-primary/10 transition-colors uppercase text-xs font-bold"
        title={labels[current]}
      >
        {value}
      </button>
      {open && (
        <>
          <button className="fixed inset-0 z-40 cursor-default" aria-hidden="true" onClick={() => setOpen(false)} />
          <ul role="listbox" className="absolute right-0 mt-2 z-50 w-40 bg-surface-container-lowest rounded-xl shadow-lg border border-outline-variant/30 overflow-hidden">
            {locales.map((lc) => (
              <li key={lc}>
                <button
                  type="button"
                  role="option"
                  aria-selected={lc === value}
                  onClick={() => choose(lc)}
                  className={`w-full text-left px-3 py-2 text-sm flex items-center justify-between hover:bg-surface-container ${lc === value ? 'text-primary font-semibold' : 'text-on-surface'}`}
                >
                  <span>{labels[lc]}</span>
                  <span className="text-xs opacity-60 uppercase">{lc}</span>
                </button>
              </li>
            ))}
          </ul>
        </>
      )}
    </div>
  );
}
