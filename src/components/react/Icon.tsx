import type { ComponentProps } from 'react';
import { HugeiconsIcon } from '@hugeicons/react';

export type HugeIconData = ComponentProps<typeof HugeiconsIcon>['icon'];

export interface IconProps {
  icon: HugeIconData;
  size?: number;
  strokeWidth?: number;
  className?: string;
  label?: string;
}

export function Icon({
  icon,
  size = 18,
  strokeWidth = 1.6,
  className = '',
  label,
}: IconProps) {
  return (
    <HugeiconsIcon
      icon={icon}
      size={size}
      color="currentColor"
      strokeWidth={strokeWidth}
      className={className}
      aria-hidden={label ? undefined : true}
      aria-label={label}
      role={label ? 'img' : undefined}
    />
  );
}
