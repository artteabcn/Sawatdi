import en from './en.json';
import fr from './fr.json';
import de from './de.json';

export const locales = ['en', 'fr', 'de'] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = 'en';
export const LOCALE_COOKIE = 'sawatdi:lang';

const dictionaries: Record<Locale, Record<string, string>> = {
  en: en as Record<string, string>,
  fr: fr as Record<string, string>,
  de: de as Record<string, string>
};

export function isLocale(x: string | undefined): x is Locale {
  return !!x && (locales as readonly string[]).includes(x);
}

export function normalizeLocale(x: string | undefined): Locale {
  return isLocale(x) ? x : defaultLocale;
}

/** Resolve a locale from cookie, then Accept-Language header, else default. */
export function negotiateLocale(opts: {
  cookie?: string | null;
  acceptLanguage?: string | null;
}): Locale {
  const raw = opts.cookie ?? '';
  const cookiePair = raw.split(';').map((s) => s.trim()).find((s) => s.startsWith(LOCALE_COOKIE + '='));
  const cookieVal = cookiePair?.split('=').slice(1).join('=');
  if (cookieVal && isLocale(cookieVal)) return cookieVal;
  const al = opts.acceptLanguage ?? '';
  for (const part of al.split(',')) {
    const tag = part.split(';')[0]?.trim().toLowerCase().split('-')[0];
    if (tag && isLocale(tag)) return tag;
  }
  return defaultLocale;
}

export type Translator = (key: string, vars?: Record<string, string | number>) => string;

export function useTranslations(locale: Locale): Translator {
  const dict = dictionaries[locale] ?? dictionaries[defaultLocale];
  return (key, vars) => {
    let str = dict[key] ?? dictionaries[defaultLocale][key] ?? key;
    if (vars) {
      for (const [k, v] of Object.entries(vars)) {
        str = str.replace(`{${k}}`, String(v));
      }
    }
    return str;
  };
}

/** Build a locale-prefixed path, e.g. localePath('en','/situations') -> '/en/situations'. */
export function localePath(locale: Locale, path = '/'): string {
  const p = path.startsWith('/') ? path : '/' + path;
  return `/${locale}${p === '/' ? '' : p}` || `/${locale}`;
}

/** Strip a leading /<locale> segment from a pathname. */
export function stripLocale(pathname: string): { locale: Locale; rest: string } {
  const m = pathname.match(/\/(en|fr|de)(\/|$)/);
  if (!m) return { locale: defaultLocale, rest: pathname };
  const locale = normalizeLocale(m[0].split('/')[1]);
  const rest = pathname.replace(/^\/(en|fr|de)/, '') || '/';
  return { locale, rest };
}
