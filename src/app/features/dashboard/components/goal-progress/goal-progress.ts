import { Component, computed, input } from '@angular/core';
import { type ProgressGoal } from '@shared/models/portfolio-goal';
import { MoneyPipe } from '@shared/pipes/money-pipe';
import { Bar } from '@shared/ui';
import { formatMoney } from '@shared/utils/format';

@Component({
  selector: 'app-goal-progress',
  imports: [Bar, MoneyPipe],
  host: { class: 'block' },
  templateUrl: './goal-progress.html',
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
