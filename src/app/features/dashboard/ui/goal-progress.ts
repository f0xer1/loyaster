import { Component, computed, input } from '@angular/core';
import { type ProgressGoal } from '@shared/models/portfolio-goal';
import { MoneyPipe } from '@shared/pipes/money-pipe';
import { Bar } from '@shared/ui';
import { formatMoney } from '@shared/utils/format';

@Component({
  selector: 'app-goal-progress',
  imports: [Bar, MoneyPipe],
  host: { class: 'block' },
  template: `
    <p class="mb-1 text-2xs tracking-wide text-fg-secondary uppercase">{{ goal().label }}</p>
    <div class="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3">
      <ui-bar [value]="percent()" [label]="description()">{{ goal().value | money }}</ui-bar>
      <b aria-hidden="true">{{ goal().target[1] | money }}</b>
    </div>
    <p aria-hidden="true" class="mt-1 text-center text-xs text-fg-muted">{{ percent() }}%</p>
  `,
})
export class GoalProgress {
  readonly goal = input.required<ProgressGoal>();

  protected readonly percent = computed(() =>
    Math.round((this.goal().value / this.goal().target[1]) * 100),
  );
  protected readonly description = computed(
    () =>
      `${this.goal().label}: ${formatMoney(this.goal().value)} of ${formatMoney(this.goal().target[1])}, ${this.percent()}%`,
  );
}
