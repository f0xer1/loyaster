import { type Tone } from '@shared/models/tone';

/** Tailwind classes per tone, kept in one place so every badge and dot agrees. */
export const TONE_TEXT: Record<Tone, string> = {
  success: 'text-success',
  warning: 'text-warning',
  danger: 'text-danger-fg',
  info: 'text-link',
};

export const TONE_SOFT: Record<Tone, string> = {
  success: 'bg-success-soft text-success',
  warning: 'bg-warning-soft text-warning',
  danger: 'bg-danger-soft text-danger-fg',
  info: 'bg-primary-soft text-link',
};

export const TONE_SOLID: Record<Tone, string> = {
  success: 'bg-success',
  warning: 'bg-warning',
  danger: 'bg-danger',
  info: 'bg-info',
};
