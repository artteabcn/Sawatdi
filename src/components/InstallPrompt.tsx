import { useEffect, useState } from 'react';
import { useTranslations, type Locale } from '../i18n/ui.js';

interface InstallPromptProps {
  locale: Locale;
}

type InstallEvent = Event & {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>;
};

declare global {
  interface Window {
    sawatdiInstall?: InstallEvent;
  }
}

const DISMISSED_KEY = 'sawatdi:install-dismissed';

function isInstalled(): boolean {
  return (
    window.matchMedia('(display-mode: standalone)').matches ||
    ('standalone' in navigator && navigator.standalone === true)
  );
}

// Safari on iPhone and iPad has no install button to offer, only instructions.
function isIos(): boolean {
  return /iphone|ipad|ipod/i.test(navigator.userAgent) || (/macintosh/i.test(navigator.userAgent) && navigator.maxTouchPoints > 1);
}

export default function InstallPrompt({ locale }: InstallPromptProps) {
  const t = useTranslations(locale);
  const [open, setOpen] = useState(false);
  const [offer, setOffer] = useState<InstallEvent>();

  useEffect(() => {
    if (isInstalled()) return;
    const unasked = (): void => {
      setOffer(window.sawatdiInstall);
      if (!localStorage.getItem(DISMISSED_KEY) && (window.sawatdiInstall || isIos())) setOpen(true);
    };
    const asked = (event: MouseEvent): void => {
      if (!(event.target as Element).closest('[data-install]')) return;
      setOffer(window.sawatdiInstall);
      setOpen(true);
    };
    const installed = (): void => setOpen(false);

    unasked();
    window.addEventListener('sawatdi:installable', unasked);
    window.addEventListener('appinstalled', installed);
    document.addEventListener('click', asked);
    return () => {
      window.removeEventListener('sawatdi:installable', unasked);
      window.removeEventListener('appinstalled', installed);
      document.removeEventListener('click', asked);
    };
  }, []);

  function dismiss(): void {
    localStorage.setItem(DISMISSED_KEY, '1');
    setOpen(false);
  }

  async function install(): Promise<void> {
    if (!offer) return;
    await offer.prompt();
    // An offer can only be used once.
    window.sawatdiInstall = undefined;
    const { outcome } = await offer.userChoice;
    if (outcome === 'dismissed') localStorage.setItem(DISMISSED_KEY, '1');
    setOpen(false);
  }

  if (!open) return null;

  return (
    <aside className="install-prompt rounded-2xl border border-outline-variant p-4 shadow-xl" aria-labelledby="install-title">
      <div className="flex items-start gap-3">
        <img src="/icon-192.png" alt="" width="44" height="44" className="rounded-xl" />
        <div>
          <p id="install-title" className="font-semibold">{t('install.title')}</p>
          <p className="text-sm">{t(offer ? 'install.body' : isIos() ? 'install.ios' : 'install.manual')}</p>
        </div>
      </div>
      <div className="mt-3 flex justify-end gap-2">
        <button type="button" onClick={dismiss} className="min-h-[44px] rounded-full px-4 text-sm font-semibold transition-transform active:scale-95">
          {t('install.later')}
        </button>
        {offer ? (
          <button type="button" onClick={install} className="min-h-[44px] rounded-full bg-primary px-5 text-sm font-semibold text-on-primary transition-transform active:scale-95">
            {t('install.button')}
          </button>
        ) : null}
      </div>
    </aside>
  );
}
