import { useEffect, useState } from 'react';
import { Icon } from './Icon';
import { ArrowUpRightIcon } from '../icons';
import { ThemeToggle, type ThemeToggleProps } from './ThemeToggle';
import { LanguageSwitcher } from './LanguageSwitcher';
import type { Locale } from '../../i18n/utils';

export interface NavItem {
  label: string;
  href: string;
  active: boolean;
}

export interface MobileNavigationProps {
  items: NavItem[];
  currentLocale: Locale;
  enHref: string;
  frHref: string;
  themeLabels: ThemeToggleProps['labels'];
  languageLabel: string;
  menuOpenLabel: string;
  menuCloseLabel: string;
}

const CASCADE_PADDING = ['pl-4', 'pl-6', 'pl-8', 'pl-10', 'pl-12'];

export function MobileNavigation({
  items,
  currentLocale,
  enHref,
  frHref,
  themeLabels,
  languageLabel,
  menuOpenLabel,
  menuCloseLabel,
}: MobileNavigationProps) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const header = document.getElementById('site-header');
    if (header && open) {
      header.dataset.scrolled = 'true';
    }

    if (!open) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('keydown', onKeyDown);
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [open]);

  return (
    <div className="md:hidden">
      {/* Burger minimaliste à deux lignes animées ±45° */}
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-controls="mobile-nav-drawer"
        aria-label={open ? menuCloseLabel : menuOpenLabel}
        className="relative inline-flex h-10 w-10 items-center justify-center bg-transparent text-[var(--text-primary)] hover:opacity-80 transition-opacity cursor-pointer"
      >
        <span className="sr-only">{open ? menuCloseLabel : menuOpenLabel}</span>
        <span className="relative h-3.5 w-5" aria-hidden="true">
          <span
            className={`absolute left-0 h-[1.5px] w-5 bg-current transition-transform duration-300 ease-[cubic-bezier(0.27,0,0.51,1)] ${
              open ? 'top-[6px] rotate-45' : 'top-[2px] rotate-0'
            }`}
          />
          <span
            className={`absolute left-0 h-[1.5px] w-5 bg-current transition-transform duration-300 ease-[cubic-bezier(0.27,0,0.51,1)] ${
              open ? 'top-[6px] -rotate-45' : 'top-[10px] rotate-0'
            }`}
          />
        </span>
      </button>

      {open && (
        <div
          id="mobile-nav-drawer"
          role="dialog"
          aria-modal="true"
          className="fixed inset-x-0 top-[72px] h-[calc(100dvh-72px)] z-50 bg-[var(--bg-primary)] border-t border-[var(--border)] flex flex-col justify-between px-5 py-10 overflow-y-auto"
        >
          <ul className="space-y-2 my-auto">
            {items.map((item, index) => {
              const cascadeClass = CASCADE_PADDING[index] ?? 'pl-6';
              return (
                <li key={item.href}>
                  <a
                    href={item.href}
                    onClick={() => setOpen(false)}
                    aria-current={item.active ? 'page' : undefined}
                    className={`group flex items-center justify-between py-3.5 pr-3 ${cascadeClass} font-display text-2xl sm:text-3xl tracking-[-0.03em] transition-colors duration-200 ${
                      item.active
                        ? 'text-[var(--text-primary)] font-medium'
                        : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                    }`}
                  >
                    <span className="inline-flex items-baseline gap-3">
                      <span className="font-mono-tech text-[10px] text-[var(--text-muted)] opacity-50">
                        0{index + 1}
                      </span>
                      <span>{item.label}</span>
                    </span>
                    <Icon
                      icon={ArrowUpRightIcon}
                      size={16}
                      className="text-[var(--text-muted)] opacity-40 group-hover:opacity-100 transition-opacity"
                    />
                  </a>
                </li>
              );
            })}
          </ul>

          <div className="pt-6 border-t border-[var(--border)] flex items-center justify-between gap-4 opacity-45 hover:opacity-95 transition-opacity">
            <LanguageSwitcher
              currentLocale={currentLocale}
              enHref={enHref}
              frHref={frHref}
              ariaLabel={languageLabel}
            />
            <ThemeToggle labels={themeLabels} />
          </div>
        </div>
      )}
    </div>
  );
}