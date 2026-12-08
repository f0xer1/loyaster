import { Component, computed, input } from '@angular/core';
import { dataOf, type LoadState } from '@shared/models/load-state';
import { MoneyPipe } from '@shared/pipes/money-pipe';
import { ShortDatePipe } from '@shared/pipes/short-date-pipe';
import { Card, EmptyState, ErrorState, Skeleton } from '@shared/ui';
import { type PolicyRow } from '../data-access/policy-math';

@Component({
  selector: 'app-policy-cards',
  imports: [Card, EmptyState, ErrorState, Skeleton, MoneyPipe, ShortDatePipe],
  template: `
    <ui-card>
      @let current = state();
      @switch (current.status) {
        @case ('error') {
          <ui-error-state [error]="current.error" />
        }
        @default {
          @if (rows(); as list) {
            <ul class="grid auto-cols-[minmax(12rem,1fr)] grid-flow-col gap-4 overflow-x-auto pb-1">
              @for (policy of list; track policy.id) {
                <li class="rounded-lg bg-surface-raised p-4" [class.opacity-60]="policy.pending">
                  <h3 class="text-base">{{ policy.lob }}</h3>
                  <p class="text-fg-muted">Premium: {{ policy.premium | money: 'full' }}</p>
                  <p class="text-fg-muted">
                    Eff. date:
                    {{ policy.effective ? (policy.effective | shortDate) : policy.status }}
                  </p>
                </li>
              } @empty {
                <li><ui-empty-state title="No policies yet" icon="file-input" /></li>
              }
            </ul>
          } @else {
            <ui-skeleton>
              <div
                class="grid auto-cols-[minmax(12rem,1fr)] grid-flow-col gap-4 overflow-hidden pb-1"
              >
                @for (card of [1, 2, 3, 4]; track card) {
                  <div class="ghost h-24 rounded-lg"></div>
                }
              </div>
            </ui-skeleton>
          }
        }
      }
    </ui-card>
  `,
})
export class PolicyCards {
  readonly state = input.required<LoadState<readonly PolicyRow[]>>();

  protected readonly rows = computed(() => dataOf(this.state()));
}
