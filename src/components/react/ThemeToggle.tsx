import { useEffect, useState } from 'react';
import { Icon } from './Icon';
import { SunIcon, MoonIcon, SystemMonitorIcon } from '../icons';
import {
  getStoredThemeMode,
  setStoredThemeMode,
  type ThemeMode,
} from '../../utils/theme';

export interface ThemeToggleProps {
  labels: {
    label: string;
    light: string;
    dark: string;
    system: string;
  };
}

const CYCLE_ORDER: ThemeMode[] = ['dark', 'light', 'system'];

export function ThemeToggle({ labels }: ThemeToggleProps) {
  const [mode, setMode] = useState<ThemeMode>('system');

  useEffect(() => {
    setMode(getStoredThemeMode());

    const handleChange = (event: Event) => {
      const detail = (event as CustomEvent<{ mode: ThemeMode }>).detail;
      if (detail?.mode) setMode(detail.mode);
    };

    window.addEventListener('theme-mode-change', handleChange);
    return () => window.removeEventListener('theme-mode-change', handleChange);
  }, []);

  const cycleTheme = () => {
    const nextIndex = (CYCLE_ORDER.indexOf(mode) + 1) % CYCLE_ORDER.length;
    const nextMode = CYCLE_ORDER[nextIndex];
    setMode(nextMode);
    setStoredThemeMode(nextMode);
  };

  const currentMeta = {
    light: { text: labels.light, icon: SunIcon },
    dark: { text: labels.dark, icon: MoonIcon },
    system: { text: labels.system, icon: SystemMonitorIcon },
  }[mode];

  return (
    <button
      type="button"
      onClick={cycleTheme}
      title={`${labels.label}: ${currentMeta.text}`}
      aria-label={`${labels.label}: ${currentMeta.text}`}
      className="inline-flex h-6 w-6 items-center justify-center bg-transparent text-[var(--text-muted)] hover:text-[var(--text-primary)] transition-colors duration-200 cursor-pointer"
    >
      <Icon icon={currentMeta.icon} size={13} strokeWidth={1.5} />
    </button>
  );
}