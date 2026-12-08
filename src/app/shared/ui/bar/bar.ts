import { Component, computed, input } from '@angular/core';
import { type Tone } from '@shared/models/tone';
import { FILL } from './bar.constants';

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
