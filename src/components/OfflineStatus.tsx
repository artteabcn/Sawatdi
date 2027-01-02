import { useEffect, useState } from 'react';
import { useTranslations, type Locale } from '../i18n/ui.js';
import { offlineState, saveForOffline, type OfflineState } from '../services/offline.js';

interface OfflineStatusProps {
  locale: Locale;
}

export default function OfflineStatus({ locale }: OfflineStatusProps) {
  const t = useTranslations(locale);
  const [state, setState] = useState<OfflineState>('unavailable');

  useEffect(() => {
    const changed = (): void => setState(offlineState());
    window.addEventListener('sawatdi:offline', changed);
    changed();
    void saveForOffline(locale);
    return () => window.removeEventListener('sawatdi:offline', changed);
  }, [locale]);

  return (
    <p role="status" data-offline={state} className="mt-3 text-sm">
      {t(`offline.${state}`)}
    </p>
  );
}
