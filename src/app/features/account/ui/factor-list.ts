import { Component, computed, input } from '@angular/core';
import { type Tone } from '@shared/models/tone';
import { Bar, Card, Icon } from '@shared/ui';
import { TONE_TEXT } from '@shared/ui/tone-classes';

export interface Factor {
  readonly name: string;
  readonly impact: number;
}

@Component({
  selector: 'app-factor-list',
  imports: [Bar, Card, Icon],
  template: `
    <ui-card tone="raised">
      <h3 class="mb-2 flex items-center gap-2 text-base" [class]="toneText()">
        <ui-icon [name]="tone() === 'success' ? 'trend-up' : 'trend-down'" />
        {{ heading() }}
      </h3>
      <ol class="grid gap-4">
        @for (factor of rows(); track factor.name; let index = $index) {
          <li class="grid grid-cols-[1.75rem_minmax(0,1fr)] items-center gap-x-3 gap-y-1">
            <b
              aria-hidden="true"
              class="row-span-2 grid size-7 place-items-center rounded-full border text-xs font-normal"
              [class]="toneText()"
            >
              {{ index + 1 }}
            </b>
            <span>{{ factor.name }}</span>
            <span class="grid grid-cols-[minmax(0,1fr)_3rem] items-center gap-3">
              <ui-bar
                [value]="factor.width"
                [tone]="tone()"
                [thin]="true"
                [label]="factor.name + ': ' + factor.text"
              />
              <span class="text-right text-xs text-fg-muted">{{ factor.text }}</span>
            </span>
          </li>
        } @empty {
          <li class="text-fg-muted">No factors.</li>
        }
      </ol>
    </ui-card>
  `,
})
export class FactorList {
  readonly heading = input.required<string>();
  readonly factors = input.required<readonly Factor[]>();
  readonly tone = input<Tone>('success');

  protected readonly toneText = computed(() => TONE_TEXT[this.tone()]);
  protected readonly rows = computed(() => {
    const factors = this.factors();
    const max = Math.max(...factors.map((factor) => Math.abs(factor.impact)), 1);
    return factors.map((factor) => ({
      name: factor.name,
      width: (Math.abs(factor.impact) / max) * 100,
      text: `${factor.impact > 0 ? '+' : ''}${factor.impact}%`,
    }));
  });
}
