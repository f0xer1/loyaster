import { Component, computed, input } from '@angular/core';
import { dataOf, type LoadState } from '@shared/models/load-state';
import { type PortfolioGoal } from '@shared/models/portfolio-goal';
import { EmptyState, ErrorState, Skeleton } from '@shared/ui';
import { GoalProgress } from './goal-progress';
import { GoalRange } from './goal-range';

@Component({
  selector: 'app-portfolio-goals',
  imports: [GoalRange, GoalProgress, Skeleton, ErrorState, EmptyState],
  template: `
    @let current = state();
    @switch (current.status) {
      @case ('error') {
        <ui-error-state [error]="current.error" />
      }
      @default {
        @if (goals(); as list) {
          <ul class="grid gap-6">
            @for (goal of list; track goal.id) {
              <li>
                @switch (goal.kind) {
                  @case ('range') {
                    <app-goal-range [goal]="goal" />
                  }
                  @case ('progress') {
                    <app-goal-progress [goal]="goal" />
                  }
                }
              </li>
            } @empty {
              <ui-empty-state title="No goals set" icon="target" />
            }
          </ul>
        } @else {
          <ui-skeleton>
            <div class="grid gap-6">
              <div class="ghost h-24"></div>
              <div class="ghost h-24"></div>
              <div class="ghost h-15.5"></div>
              <div class="ghost h-15.5"></div>
            </div>
          </ui-skeleton>
        }
      }
    }
  `,
})
export class PortfolioGoals {
  readonly state = input.required<LoadState<readonly PortfolioGoal[]>>();

  protected readonly goals = computed(() => dataOf(this.state()));
}
