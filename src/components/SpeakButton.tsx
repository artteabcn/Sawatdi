import { useTranslations, type Locale } from '../i18n/ui.js';
import { speakThai } from '../services/audio.js';

interface SpeakButtonProps {
  locale: Locale;
  text: string;
}

export default function SpeakButton({ locale, text }: SpeakButtonProps) {
  const t = useTranslations(locale);
  return (
    <button type="button" className="speak" aria-label={`${t('audio.listen')}: ${text}`} onClick={() => speakThai(text, t('audio.unavailable'))}>
      <span className="material-symbols-outlined" aria-hidden="true">volume_up</span>
    </button>
  );
}
