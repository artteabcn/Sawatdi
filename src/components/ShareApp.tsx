import { useEffect, useRef, useState } from 'react';
import { useTranslations, type Locale } from '../i18n/ui.js';

interface ShareAppProps {
  locale: Locale;
}

// The root address sends each friend to their own language.
const LINK = 'https://sawatdi.pages.dev/';
const choice = 'flex min-h-[48px] items-center justify-center gap-2 rounded-2xl bg-primary/10 px-4 text-sm font-semibold transition-transform duration-150 ease-out active:scale-[0.97]';

/** The share panel. Anything marked `data-share` opens it. */
export default function ShareApp({ locale }: ShareAppProps) {
  const t = useTranslations(locale);
  const dialog = useRef<HTMLDialogElement>(null);
  const [copied, setCopied] = useState(false);
  const [native, setNative] = useState(false);
  const message = `${t('share.message')} ${LINK}`;

  useEffect(() => {
    setNative(typeof navigator.share === 'function');
    const asked = (event: MouseEvent): void => {
      if (!(event.target as Element).closest('[data-share]')) return;
      setCopied(false);
      dialog.current?.showModal();
    };
    document.addEventListener('click', asked);
    return () => document.removeEventListener('click', asked);
  }, []);

  async function copy(): Promise<void> {
    await navigator.clipboard.writeText(LINK).then(() => setCopied(true), () => undefined);
  }

  const links = [
    { name: 'WhatsApp', icon: 'chat', href: `https://wa.me/?text=${encodeURIComponent(message)}` },
    { name: 'LINE', icon: 'forum', href: `https://line.me/R/share?text=${encodeURIComponent(message)}` },
    { name: t('share.email'), icon: 'mail', href: `mailto:?subject=${encodeURIComponent(t('app.name'))}&body=${encodeURIComponent(message)}` }
  ];

  return (
    <dialog ref={dialog} aria-labelledby="share-title" className="share-dialog" onClick={(event) => event.target === event.currentTarget && event.currentTarget.close()}>
      <div className="p-5">
        <div className="flex items-center justify-between gap-3">
          <h2 id="share-title" className="text-lg font-bold">{t('share.title')}</h2>
          <button type="button" aria-label={t('action.close')} onClick={() => dialog.current?.close()} className="inline-flex h-11 w-11 items-center justify-center rounded-full">
            <span className="material-symbols-outlined" aria-hidden="true">close</span>
          </button>
        </div>
        <img src="/share-qr.svg" alt={t('share.qr')} width="200" height="200" className="mx-auto mt-2 rounded-2xl bg-white" />
        <p className="mt-2 text-center text-sm">{t('share.scan')}</p>
        <p className="mt-1 break-all text-center text-sm font-semibold">{LINK}</p>
        <div className="mt-4 grid grid-cols-2 gap-2">
          <button type="button" onClick={copy} className={choice}>
            <span className="material-symbols-outlined" aria-hidden="true">{copied ? 'check' : 'content_copy'}</span>
            <span aria-live="polite">{t(copied ? 'share.copied' : 'share.copy')}</span>
          </button>
          {links.map((link) => (
            <a key={link.name} href={link.href} target="_blank" rel="noopener noreferrer" className={choice}>
              <span className="material-symbols-outlined" aria-hidden="true">{link.icon}</span>
              {link.name}
            </a>
          ))}
        </div>
        {native && (
          <button type="button" onClick={() => void navigator.share({ title: t('app.name'), text: t('share.message'), url: LINK }).catch(() => undefined)} className={`${choice} mt-2 w-full`}>
            <span className="material-symbols-outlined" aria-hidden="true">ios_share</span>
            {t('share.more')}
          </button>
        )}
      </div>
    </dialog>
  );
}
