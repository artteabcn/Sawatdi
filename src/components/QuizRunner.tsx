import { markLessonComplete, recordQuiz } from '../stores/progress.js';
import SpeakButton from './SpeakButton.js';
import { useMemo, useState } from 'react';
import { useTranslations, type Locale } from '../i18n/ui.js';

export type QuizQuestion = {
  id: string;
  kind: 'multiple-choice' | 'true-false' | 'type-answer';
  prompt: string;
  promptThai?: string;
  options?: string[];
  answer: string;
  explanation?: string;
};

interface QuizRunnerProps {
  locale: Locale;
  slug: string;
  questions: QuizQuestion[];
  /** Pronunciation of each Thai word that appears. */
  say: Record<string, string>;
}

function normalizeValue(value: string): string {
  return value.trim().toLowerCase();
}

export default function QuizRunner({ locale, slug, questions, say }: QuizRunnerProps) {
  const t = useTranslations(locale);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selected, setSelected] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [correctCount, setCorrectCount] = useState(0);
  const [finished, setFinished] = useState(false);

  const current = questions[currentIndex];

  const isCorrect = useMemo(() => {
    if (!submitted) return false;
    const expected = normalizeValue(current.answer);
    const guess = normalizeValue(selected);
    if (current.kind === 'type-answer') {
      return guess === expected;
    }
    return guess === expected;
  }, [current, selected, submitted]);

  // The Thai word in the question; when the question is in English, the Thai
  // answer is offered only after checking.
  const thai = /[\u0E00-\u0E7F][\u0E00-\u0E7F ]*/;
  const spoken = current.prompt.match(thai)?.[0] ?? (submitted ? current.answer.match(thai)?.[0] : undefined);

  const sound = (text: string): string | undefined => say[text.match(thai)?.[0].trim() ?? ''];
  const prompted = sound(current.prompt);

  const progressLabel = `${currentIndex + 1} / ${questions.length}`;

  const handleSubmit = () => {
    if (!selected) return;
    setSubmitted(true);
    if (normalizeValue(selected) === normalizeValue(current.answer)) {
      setCorrectCount((count) => count + 1);
    }
  };

  const handleNext = () => {
    if (currentIndex + 1 >= questions.length) {
      setFinished(true);
      recordQuiz({ slug, correct: correctCount, total: questions.length, takenAt: new Date().toISOString() });
      const score = Math.round((correctCount / questions.length) * 100);
      if (score >= 70) markLessonComplete(slug, score);
      return;
    }
    setCurrentIndex((index) => index + 1);
    setSelected('');
    setSubmitted(false);
  };

  const handleRestart = () => {
    setCurrentIndex(0);
    setSelected('');
    setSubmitted(false);
    setCorrectCount(0);
    setFinished(false);
  };

  return (
    <div className="space-y-8">
      {finished ? (
        <div className="rounded-[32px] bg-surface-container-lowest p-8 shadow-sm border border-outline-variant/30 text-center">
          <p className="text-sm uppercase tracking-[0.25em] text-on-surface-variant">{t('quizzes.title')}</p>
          <h2 className="mt-4 text-4xl font-bold text-on-surface">{t('quizzes.score', { correct: correctCount, total: questions.length })}</h2>
          <button type="button" onClick={handleRestart} className="mt-8 btn-primary px-8 py-3">
            {t('action.startOver')}
          </button>
        </div>
      ) : (
        <div className="rounded-[32px] bg-surface-container-lowest p-8 shadow-sm border border-outline-variant/30">
          <div className="flex flex-col gap-4 sm:flex-row sm:justify-between sm:items-center">
            <div>
              <p className="text-sm uppercase tracking-[0.25em] text-on-surface-variant">{t('quizzes.title')}</p>
              <h2 className="mt-2 text-3xl font-bold text-on-surface">{current.prompt}</h2>
              {prompted ? <p className="mt-2 text-lg text-on-surface-variant">{prompted}</p> : null}
              {spoken ? <div className="mt-2"><SpeakButton locale={locale} text={spoken.trim()} /></div> : null}
              {current.promptThai ? <p className="mt-2 text-sm text-on-surface-variant">{current.promptThai}</p> : null}
            </div>
            <span className="rounded-full bg-surface-container border border-outline-variant/20 px-4 py-2 text-sm font-semibold text-on-surface-variant">
              {progressLabel}
            </span>
          </div>

          <div className="mt-8 space-y-4">
            {current.kind === 'multiple-choice' && current.options ? (
              <div className="grid gap-3">
                {current.options.map((option) => (
                  <button
                    key={option}
                    type="button"
                    onClick={() => !submitted && setSelected(option)}
                    className={`rounded-3xl border p-4 text-left transition-colors ${
                      selected === option ? 'border-primary bg-primary/10' : 'border-outline-variant/20 bg-surface'
                    } ${submitted ? 'opacity-70 cursor-not-allowed' : 'hover:border-primary/70'} `}
                    disabled={submitted}
                  >
                    <span className="block">{option}</span>
                    {sound(option) ? <span className="block text-sm text-on-surface-variant">{sound(option)}</span> : null}
                  </button>
                ))}
              </div>
            ) : current.kind === 'true-false' ? (
              <div className="grid grid-cols-2 gap-3">
                {['true', 'false'].map((option) => (
                  <button
                    key={t(option === 'true' ? 'quiz.true' : 'quiz.false')}
                    type="button"
                    onClick={() => !submitted && setSelected(option)}
                    className={`rounded-3xl border p-4 text-sm font-semibold transition-colors ${
                      selected === option ? 'border-primary bg-primary/10' : 'border-outline-variant/20 bg-surface'
                    } ${submitted ? 'opacity-70 cursor-not-allowed' : 'hover:border-primary/70'}`}
                    disabled={submitted}
                  >
                    {option}
                  </button>
                ))}
              </div>
            ) : (
              <input
                type="text"
                value={selected}
                onChange={(event) => setSelected(event.target.value)}
                disabled={submitted}
                placeholder={t('quizzes.start')}
                className="w-full rounded-3xl border border-outline-variant/20 bg-surface p-4 text-base focus:border-primary focus:ring-2 focus:ring-primary/10"
              />
            )}
          </div>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <button
              type="button"
              onClick={submitted ? handleNext : handleSubmit}
              disabled={!selected}
              className="btn-primary w-full sm:w-auto px-6 py-3"
            >
              {submitted ? t('action.next') : t('quizzes.check')}
            </button>
            {submitted ? (
              <div className="rounded-3xl bg-surface p-4 text-sm text-on-surface-variant">
                {isCorrect ? '✅ Correct' : '❌ Wrong'}
                {current.explanation ? <p className="mt-2 text-sm text-on-surface">{current.explanation}</p> : null}
              </div>
            ) : null}
          </div>
        </div>
      )}
    </div>
  );
}
