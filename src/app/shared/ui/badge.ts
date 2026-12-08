import { Component, computed, input } from '@angular/core';
import { type Tone } from '@shared/models/tone';
import { TONE_SOFT } from './tone-classes';

export type BadgeTone = Tone | 'neutral' | 'outline' | 'strong';

const TONES: Record<BadgeTone, string> = {
  ...TONE_SOFT,
  neutral: 'bg-primary-soft text-fg text-2xs uppercase tracking-wide',
  outline: 'border border-primary text-link font-medium',
  strong: 'bg-info-strong text-fg font-medium',
};

/** Pill with text. Colour is never the only carrier: the text says the same. */
@Component({
  selector: 'ui-badge',
  host: { '[class]': 'classes()' },
  template: `<ng-content />`,
})
export class Badge {
  readonly tone = input<BadgeTone>('neutral');

  protected readonly classes = computed(
    () =>
      `inline-flex h-5.5 min-w-11 items-center justify-center gap-1.5 rounded-full px-2 text-xs font-semibold whitespace-nowrap tabular ${TONES[this.tone()]}`,
  );
}
