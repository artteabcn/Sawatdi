import { useStore } from '@nanostores/react';
import { progress } from '../stores/progress.js';
import { localePath, useTranslations, type Locale } from '../i18n/ui.js';

interface NextLessonProps {
  locale: Locale;
  lessons: { slug: string; title: string }[];
}

export default function NextLesson({ locale, lessons }: NextLessonProps) {
  const t = useTranslations(locale);
  const { lessons: seen } = useStore(progress);
  const done = lessons.filter((l) => seen[l.slug]?.completed).length;
  const next = lessons.find((l) => !seen[l.slug]?.completed);
  const percent = lessons.length ? Math.round((done / lessons.length) * 100) : 0;

  return (
    <a href={localePath(locale, next ? `/lessons/${next.slug}` : '/lessons')} className="block rounded-[24px] bg-primary p-6 text-white shadow-xl transition-transform active:scale-[0.98]">
      <span className="text-xs font-semibold uppercase tracking-widest">{t('home.next.label')}</span>
      <h2 className="mb-4 mt-2 text-2xl font-bold">{next ? next.title : t('home.next.all')}</h2>
      <div className="h-2 overflow-hidden rounded-full bg-white/25">
        <div className="h-full rounded-full bg-white" style={{ width: `${percent}%` }} />
      </div>
      <p className="mt-2 text-sm">{t('home.next.progress', { done, total: lessons.length })}</p>
      <span className="mt-4 inline-block rounded-full bg-white px-6 py-2 text-sm font-bold text-on-primary-container dark:text-stone-900">
        {done === 0 ? t('home.next.start') : t('action.continue')}
      </span>
    </a>
  );
}
