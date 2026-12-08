import { Component, computed, input } from '@angular/core';
import { dataOf, type LoadState } from '@shared/models/load-state';
import { type PortfolioGoal } from '@shared/models/portfolio-goal';
import { EmptyState, ErrorState, Skeleton } from '@shared/ui';
import { GoalProgress } from '../goal-progress/goal-progress';
import { GoalRange } from '../goal-range/goal-range';

@Component({
  selector: 'app-portfolio-goals',
  imports: [GoalRange, GoalProgress, Skeleton, ErrorState, EmptyState],
  templateUrl: './portfolio-goals.html',
})
export class PortfolioGoals {
  readonly state = input.required<LoadState<readonly PortfolioGoal[]>>();

  protected readonly goals = computed(() => dataOf(this.state()));
}
