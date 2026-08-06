import { atom } from 'nanostores';

export type ThemeMode = 'light' | 'dark' | 'system';

const STORAGE_KEY = 'sawatdi:theme';

function initial(): ThemeMode {
  if (typeof localStorage === 'undefined') return 'system';
  return (localStorage.getItem(STORAGE_KEY) as ThemeMode) || 'system';
}

export const theme = atom<ThemeMode>(initial());

function apply(mode: ThemeMode): void {
  if (typeof document === 'undefined') return;
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  const isDark = mode === 'dark' || (mode === 'system' && prefersDark);
  document.documentElement.classList.toggle('dark', isDark);
  document.documentElement.style.colorScheme = isDark ? 'dark' : 'light';
}

export function setTheme(mode: ThemeMode): void {
  theme.set(mode);
  if (typeof localStorage !== 'undefined') localStorage.setItem(STORAGE_KEY, mode);
  apply(mode);
}

export function initTheme(): void {
  apply(theme.get());
  if (typeof window !== 'undefined') {
    window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', () => {
      if (theme.get() === 'system') apply('system');
    });
  }
}
