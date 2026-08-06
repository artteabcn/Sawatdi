import { useStore } from '@nanostores/react';
import { completedCount, averageScore, progress } from '../stores/progress.js';
import { useEffect } from 'react';

export default function ProgressIsland() {
  const done = useStore(completedCount);
  const avg = useStore(averageScore);
  const state = useStore(progress);

  // Keep store live-bound to localStorage mutations from other tabs.
  useEffect(() => {
    function onStorage(e: StorageEvent) {
      if (e.key === 'sawatdi:progress' && e.newValue) {
        try { progress.set(JSON.parse(e.newValue)); } catch { /* ignore */ }
      }
    }
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, []);

  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
      <div className="card text-center">
        <p className="text-xs uppercase tracking-wide text-on-surface/60">Completed</p>
        <p className="text-2xl font-bold">{done}</p>
      </div>
      <div className="card text-center">
        <p className="text-xs uppercase tracking-wide text-on-surface/60">Avg score</p>
        <p className="text-2xl font-bold">{avg}%</p>
      </div>
      <div className="card text-center">
        <p className="text-xs uppercase tracking-wide text-on-surface/60">Quizzes taken</p>
        <p className="text-2xl font-bold">{state.quizzes.length}</p>
      </div>
      <div className="card text-center">
        <p className="text-xs uppercase tracking-wide text-on-surface/60">Day streak</p>
        <p className="text-2xl font-bold">{state.streakDays}</p>
      </div>
    </div>
  );
}
