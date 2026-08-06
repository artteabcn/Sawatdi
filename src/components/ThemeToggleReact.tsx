import { useEffect, useState } from 'react';

type Theme = 'light' | 'dark' | 'system';

export default function ThemeToggle() {
  const [theme, setTheme] = useState<Theme>('system');
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const stored = (localStorage.getItem('sawatdi:theme') as Theme) || 'system';
    setTheme(stored);
  }, []);

  function toggle() {
    const next: Theme = theme === 'light' ? 'dark' : theme === 'dark' ? 'system' : 'light';
    setTheme(next);
    localStorage.setItem('sawatdi:theme', next);
    const isDark = next === 'dark' || (next === 'system' && window.matchMedia('(prefers-color-scheme: dark)').matches);
    document.documentElement.classList.toggle('dark', isDark);
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={`Theme: ${theme}. Click to switch.`}
      className="w-9 h-9 rounded-full inline-flex items-center justify-center text-primary hover:bg-primary/10 transition-colors"
      title={theme}
    >
      {mounted ? (theme === 'dark' ? '🌙' : theme === 'light' ? '☀️' : '🖥️') : '🖥️'}
    </button>
  );
}
