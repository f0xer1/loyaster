import { type LineAccent } from '@shared/models/line-of-business';

export const ACCENT_TEXT: Record<LineAccent, string> = {
  primary: 'text-primary',
  success: 'text-success',
  violet: 'text-violet',
  warning: 'text-warning',
  danger: 'text-danger-fg',
  muted: 'text-fg-muted',
};

export const FALLBACK_ICON = 'shield-check';
