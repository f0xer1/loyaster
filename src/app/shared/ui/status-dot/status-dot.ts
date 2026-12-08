import { Component, computed, input } from '@angular/core';
import { type Tone } from '@shared/models/tone';
import { TONE_SOLID } from '../constants/tone-classes';

@Component({
  selector: 'ui-status-dot',
  host: { class: 'inline-flex items-center gap-2 whitespace-nowrap' },
  templateUrl: './status-dot.html',
})
export class StatusDot {
  readonly tone = input<Tone>('info');

  protected readonly dot = computed(() => TONE_SOLID[this.tone()]);
}
