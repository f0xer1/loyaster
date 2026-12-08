import { Component, computed, input } from '@angular/core';
import { type Tone } from '@shared/models/tone';

const FILL: Record<Tone, string> = {
  success: 'from-success/10 to-success',
  warning: 'from-warning/10 to-warning',
  danger: 'from-danger/10 to-danger',
  info: 'from-primary/10 to-primary',
};

@Component({
  selector: 'ui-bar',
  host: { role: 'img', '[attr.aria-label]': 'label()', class: 'block' },
  templateUrl: './bar.html',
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
