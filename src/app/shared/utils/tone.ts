import { type WinnabilityLevel } from '@shared/models/account';
import { type Tone } from '@shared/models/tone';

/** Loss ratio bands: under 35 % is good, over 60 % is bad. */
export const LOSS_RATIO_THRESHOLDS = { warning: 35, danger: 60 } as const;

export function lossRatioTone(lossRatio: number | null): Tone | null {
  if (lossRatio === null) return null;
  if (lossRatio > LOSS_RATIO_THRESHOLDS.danger) return 'danger';
  if (lossRatio >= LOSS_RATIO_THRESHOLDS.warning) return 'warning';
  return 'success';
}

const WINNABILITY: Record<WinnabilityLevel, { readonly rank: number; readonly tone: Tone }> = {
  Weak: { rank: 1, tone: 'danger' },
  Medium: { rank: 2, tone: 'warning' },
  Strong: { rank: 3, tone: 'success' },
  'Very Strong': { rank: 4, tone: 'success' },
};

export function winnabilityScale(level: WinnabilityLevel): {
  readonly rank: number;
  readonly tone: Tone;
} {
  return WINNABILITY[level];
}
