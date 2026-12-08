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
  templateUrl: './factor-list.html',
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
