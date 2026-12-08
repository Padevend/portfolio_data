import type { Locale } from '../../i18n/utils';

export interface LanguageSwitcherProps {
  currentLocale: Locale;
  enHref: string;
  frHref: string;
  ariaLabel: string;
}

function persistLocalePreference(locale: Locale) {
  try {
    localStorage.setItem('pavel-locale', locale);
    document.cookie = `pavel-locale=${locale}; path=/; max-age=31536000; SameSite=Lax`;
  } catch {
    // Ignore storage failures in restricted contexts
  }
}

export function LanguageSwitcher({
  currentLocale,
  enHref,
  frHref,
  ariaLabel,
}: LanguageSwitcherProps) {
  return (
    <nav
      aria-label={ariaLabel}
      className="inline-flex items-center gap-1 font-mono-tech text-[11px] tracking-wider lowercase select-none"
    >
      <a
        href={enHref}
        hrefLang="en"
        onClick={() => persistLocalePreference('en')}
        aria-current={currentLocale === 'en' ? 'true' : undefined}
        className={`px-0.5 py-0.5 transition-colors duration-200 ${
          currentLocale === 'en'
            ? 'text-[var(--text-secondary)]'
            : 'text-[var(--text-muted)] opacity-55 hover:opacity-100 hover:text-[var(--text-primary)]'
        }`}
      >
        en
      </a>
      <span className="text-[var(--text-muted)] opacity-30" aria-hidden="true">
        /
      </span>
      <a
        href={frHref}
        hrefLang="fr"
        onClick={() => persistLocalePreference('fr')}
        aria-current={currentLocale === 'fr' ? 'true' : undefined}
        className={`px-0.5 py-0.5 transition-colors duration-200 ${
          currentLocale === 'fr'
            ? 'text-[var(--text-secondary)]'
            : 'text-[var(--text-muted)] opacity-55 hover:opacity-100 hover:text-[var(--text-primary)]'
        }`}
      >
        fr
      </a>
    </nav>
  );
}