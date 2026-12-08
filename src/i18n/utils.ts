import { en } from './en';
import { fr } from './fr';

export const LOCALES = ['en', 'fr'] as const;
export type Locale = (typeof LOCALES)[number];
export const DEFAULT_LOCALE: Locale = 'en';

export function isLocale(value: string | undefined | null): value is Locale {
  return value === 'en' || value === 'fr';
}

export function getLocaleFromUrl(url: URL): Locale {
  const [, segment] = url.pathname.split('/');
  if (isLocale(segment)) return segment;
  return DEFAULT_LOCALE;
}

export function useTranslations(locale: Locale) {
  return locale === 'fr' ? fr : en;
}

export function localizePath(locale: Locale, path = ''): string {
  const clean = path.replace(/^\/+|\/+$/g, '');
  if (!clean) return `/${locale}`;
  return `/${locale}/${clean}`;
}

export function getAlternateLocale(locale: Locale): Locale {
  return locale === 'en' ? 'fr' : 'en';
}

export function switchLocaleInPath(pathname: string, targetLocale: Locale): string {
  const segments = pathname.split('/').filter(Boolean);
  if (segments.length > 0 && isLocale(segments[0])) {
    segments[0] = targetLocale;
    return `/${segments.join('/')}`;
  }
  return `/${targetLocale}${pathname === '/' ? '' : pathname}`;
}

export function formatDate(date: Date | string | undefined, locale: Locale): string {
  if (!date) return '';
  const parsed = typeof date === 'string' ? new Date(date) : date;
  if (Number.isNaN(parsed.getTime())) return '';
  return new Intl.DateTimeFormat(locale === 'fr' ? 'fr-FR' : 'en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  }).format(parsed);
}
