import { useStore } from '@nanostores/react';
import { completedCount, averageScore, currentStreak, progress } from '../stores/progress.js';
import { useTranslations, type Locale } from '../i18n/ui.js';

interface ProgressProps {
  locale: Locale;
}

export default function ProgressIsland({ locale }: ProgressProps) {
  const t = useTranslations(locale);
  const done = useStore(completedCount);
  const avg = useStore(averageScore);
  const state = useStore(progress);

  const stats = [
    { label: t('progress.streak'), value: currentStreak(state) },
    { label: t('progress.lessons'), value: done },
    { label: t('progress.quizzes'), value: state.quizzes.length },
    { label: t('progress.avg'), value: `${avg}%` }
  ];

  return (
    <dl className="grid grid-cols-2 gap-3 sm:grid-cols-4">
      {stats.map((stat) => (
        <div key={stat.label} className="card flex flex-col-reverse text-center">
          <dt className="text-xs uppercase tracking-wide text-on-surface-variant">{stat.label}</dt>
          <dd className="text-2xl font-bold">{stat.value}</dd>
        </div>
      ))}
    </dl>
  );
}
