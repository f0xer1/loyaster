import { Component, computed, input } from '@angular/core';
import { type WinnabilityLevel } from '@shared/models/account';
import { winnabilityScale } from '@shared/utils/tone';
import { STEPS } from './winnability-badge.constants';

@Component({
  selector: 'ui-winnability-badge',
  host: {
    role: 'img',
    '[attr.aria-label]': 'label()',
    class: 'inline-flex items-center gap-2 whitespace-nowrap',
  },
  templateUrl: './winnability-badge.html',
})
export class WinnabilityBadge {
  readonly level = input.required<WinnabilityLevel>();
  readonly showLabel = input(true);
  /** Text label only from 86rem of container width; narrower, dots alone keep every column in view. */
  readonly compact = input(false);

  protected readonly steps = STEPS;
  protected readonly rank = computed(() => winnabilityScale(this.level()).rank);
  protected readonly label = computed(
    () => `Winnability: ${this.level()}, ${this.rank()} of ${STEPS.length}`,
  );
}
