import { useMemo, useState, type ChangeEvent } from 'react';
import { loadDictionary } from '../lib/dictionary.js';
import SpeakButton from './SpeakButton.js';
import { splitWords, tidyThai, type Vocab } from '../lib/thai.js';
import { useTranslations, type Locale } from '../i18n/ui.js';

interface OcrReaderProps {
  locale: Locale;
  vocab: Vocab[];
}

type State =
  | { step: 'idle' }
  | { step: 'reading'; percent: number }
  | { step: 'done'; text: string }
  | { step: 'failed' };

// Large camera photos are slow to read and no more accurate.
async function shrink(file: File): Promise<HTMLCanvasElement> {
  const image = await createImageBitmap(file);
  const scale = Math.min(1, 1600 / Math.max(image.width, image.height));
  const canvas = document.createElement('canvas');
  canvas.width = Math.round(image.width * scale);
  canvas.height = Math.round(image.height * scale);
  canvas.getContext('2d')?.drawImage(image, 0, 0, canvas.width, canvas.height);
  return canvas;
}

async function readThai(file: File, onProgress: (percent: number) => void): Promise<string> {
  const { createWorker } = await import('tesseract.js');
  const base = `${window.location.origin}/ocr`;
  const worker = await createWorker('tha', 1, {
    workerPath: `${base}/worker.min.js`,
    corePath: base,
    langPath: base,
    logger: (m) => {
      if (m.status === 'recognizing text') onProgress(Math.round(m.progress * 100));
    }
  });
  try {
    const result = await worker.recognize(await shrink(file));
    return tidyThai(result.data.text);
  } finally {
    await worker.terminate();
  }
}

export default function OcrReader({ locale, vocab }: OcrReaderProps) {
  const t = useTranslations(locale);
  const [state, setState] = useState<State>({ step: 'idle' });
  const [preview, setPreview] = useState('');
  const [dictionary, setDictionary] = useState<Vocab[]>([]);

  async function onPick(event: ChangeEvent<HTMLInputElement>): Promise<void> {
    const file = event.target.files?.[0];
    event.target.value = '';
    if (!file) return;
    setPreview(URL.createObjectURL(file));
    setState({ step: 'reading', percent: 0 });
    try {
      // Without the dictionary, words from the lessons are still explained.
      const [text, entries] = await Promise.all([
        readThai(file, (percent) => setState({ step: 'reading', percent })),
        loadDictionary().catch((): Vocab[] => [])
      ]);
      setDictionary(entries);
      setState({ step: 'done', text });
    } catch {
      setState({ step: 'failed' });
    }
  }

  const busy = state.step === 'reading';
  const found = state.step === 'done' ? state.text : '';
  // Lessons come last, so their wording wins over the dictionary's.
  const words = useMemo(() => splitWords(found, [...dictionary, ...vocab]), [found, dictionary, vocab]);
  const picker = (label: string, icon: string, camera: boolean, style: string) => (
    <label className={`flex min-h-[52px] cursor-pointer items-center justify-center gap-2 rounded-full px-5 font-semibold transition-transform active:scale-95 focus-within:ring-2 focus-within:ring-primary ${style} ${busy ? 'pointer-events-none opacity-50' : ''}`}>
      <span className="material-symbols-outlined" aria-hidden="true">{icon}</span>
      {label}
      <input type="file" accept="image/*" capture={camera ? 'environment' : undefined} className="sr-only" disabled={busy} onChange={onPick} />
    </label>
  );

  return (
    <div className="space-y-4">
      <div className="grid gap-3 sm:grid-cols-2">
        {picker(t('ocr.camera'), 'camera_enhance', true, 'bg-primary text-white')}
        {picker(t('ocr.library'), 'photo_library', false, 'bg-primary/10 text-on-primary-container dark:text-inherit')}
      </div>

      {preview ? <img src={preview} alt={t('ocr.photo')} className="max-h-80 w-full rounded-2xl object-contain" /> : null}

      <div role="status">
        {state.step === 'reading' ? <p className="text-sm">{t('ocr.reading', { n: state.percent })}</p> : null}
        {state.step === 'failed' ? <p className="card">{t('ocr.failed')}</p> : null}
        {state.step === 'done' && words.length === 0 ? <p className="card">{t('ocr.nothing')}</p> : null}
      </div>

      {state.step === 'done' && words.length > 0 ? (
        <>
          <div className="card">
            <h3 className="text-sm font-semibold text-on-surface-variant">{t('ocr.found')}</h3>
            <p lang="th" className="mt-2 whitespace-pre-line break-words font-thai text-2xl font-bold">{state.text}</p>
            <div className="mt-3 flex flex-wrap items-center gap-3">
              <SpeakButton locale={locale} text={state.text} />
              <a className="inline-flex min-h-[44px] items-center text-sm underline" target="_blank" rel="noopener noreferrer" href={`https://translate.google.com/?sl=th&tl=${locale}&op=translate&text=${encodeURIComponent(state.text)}`}>
                {t('ocr.translate')}
              </a>
            </div>
          </div>
          <div className="card">
            <h3 className="text-sm font-semibold text-on-surface-variant">{t('ocr.wordbyword')}</h3>
            <ul className="mt-2 divide-y divide-outline-variant/40">
              {words.map((word, i) => (
                <li key={`${word.thai}-${i}`} className="flex items-center justify-between gap-3 py-2">
                  <span>
                    <span lang="th" className="block font-thai text-lg font-bold">{word.thai}</span>
                    <span className="text-xs text-on-surface-variant">{word.entry?.phonetic}</span>
                  </span>
                  <span className="text-right text-sm">{word.entry?.meaning ?? t('ocr.unknown')}</span>
                </li>
              ))}
            </ul>
          </div>
        </>
      ) : null}
    </div>
  );
}
