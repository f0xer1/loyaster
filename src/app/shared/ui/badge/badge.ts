import { Component, computed, input } from '@angular/core';
import { type BadgeTone } from './badge.model';
import { TONES } from './badge.constants';

/** Colour is never the only carrier: the text says the same. */
@Component({
  selector: 'ui-badge',
  host: { '[class]': 'classes()' },
  templateUrl: './badge.html',
})
export class Badge {
  readonly tone = input<BadgeTone>('neutral');

  protected readonly classes = computed(
    () =>
      `inline-flex h-5.5 min-w-11 items-center justify-center gap-1.5 rounded-full px-2 text-xs font-semibold whitespace-nowrap tabular ${TONES[this.tone()]}`,
  );
}
