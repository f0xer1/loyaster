import { Component, computed, input } from '@angular/core';
import { type WinnabilityLevel } from '@shared/models/account';
import { winnabilityScale } from '@shared/utils/tone';

const STEPS = [1, 2, 3, 4] as const;

/** Four dots filled up to the level. Exposed to assistive tech as one image with a label. */
@Component({
  selector: 'ui-winnability-badge',
  host: {
    role: 'img',
    '[attr.aria-label]': 'label()',
    class: 'inline-flex items-center gap-2 whitespace-nowrap',
  },
  template: `
    <span aria-hidden="true" class="inline-flex gap-1">
      @for (step of steps; track step) {
        <span
          class="size-2 rounded-full border-[1.5px] border-primary"
          [class.bg-primary]="step <= rank()"
        ></span>
      }
    </span>
    @if (showLabel()) {
      <span
        aria-hidden="true"
        [class]="compact() ? 'hidden text-fg-secondary min-[96rem]:inline' : 'text-fg-secondary'"
      >
        {{ level() }}
      </span>
    }
  `,
})
export class WinnabilityBadge {
  readonly level = input.required<WinnabilityLevel>();
  readonly showLabel = input(true);
  /** Hides the text label below 1536 px, where the dots alone keep the table narrow. */
  readonly compact = input(false);

  protected readonly steps = STEPS;
  protected readonly rank = computed(() => winnabilityScale(this.level()).rank);
  protected readonly label = computed(
    () => `Winnability: ${this.level()}, ${this.rank()} of ${STEPS.length}`,
  );
}
