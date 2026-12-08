import { Component, computed, input } from '@angular/core';
import { type Tone } from '@shared/models/tone';

const FILL: Record<Tone, string> = {
  success: 'from-success/10 to-success',
  warning: 'from-warning/10 to-warning',
  danger: 'from-danger/10 to-danger',
  info: 'from-primary/10 to-primary',
};

/** Horizontal bar for a share or progress. `label` is the full text description. */
@Component({
  selector: 'ui-bar',
  host: { role: 'img', '[attr.aria-label]': 'label()', class: 'block' },
  template: `
    <div
      aria-hidden="true"
      class="overflow-hidden rounded-full bg-track"
      [class]="thin() ? 'h-2' : 'h-4.5'"
    >
      <div
        class="flex h-full items-center justify-end rounded-full bg-linear-to-r pr-2 text-xs font-bold"
        [class]="fill()"
        [style.width.%]="width()"
      >
        @if (!thin()) {
          <ng-content />
        }
      </div>
    </div>
  `,
})
export class Bar {
  /** 0..100 */
  readonly value = input.required<number>();
  readonly label = input.required<string>();
  readonly tone = input<Tone>('info');
  readonly thin = input(false);

  protected readonly width = computed(() => Math.min(100, Math.max(0, this.value())));
  protected readonly fill = computed(() => FILL[this.tone()]);
}
