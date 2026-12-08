import { TONE_SOFT } from '../constants/tone-classes';
import { type BadgeTone } from './badge.model';

export const TONES: Record<BadgeTone, string> = {
  ...TONE_SOFT,
  neutral: 'bg-primary-soft text-fg text-2xs uppercase tracking-wide',
  outline: 'border border-primary text-link font-medium',
  strong: 'bg-info-strong text-fg font-medium',
};
