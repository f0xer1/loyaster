import { Component, computed, input } from '@angular/core';
import { type Tone } from '@shared/models/tone';
import { TONE_SOLID } from './tone-classes';

/** Coloured dot followed by the status text. */
@Component({
  selector: 'ui-status-dot',
  host: { class: 'inline-flex items-center gap-2 whitespace-nowrap' },
  template: `
    <span aria-hidden="true" class="size-2 shrink-0 rounded-full" [class]="dot()"></span>
    <ng-content />
  `,
})
export class StatusDot {
  readonly tone = input<Tone>('info');

  protected readonly dot = computed(() => TONE_SOLID[this.tone()]);
}
