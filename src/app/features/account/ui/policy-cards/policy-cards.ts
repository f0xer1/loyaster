import { Component, computed, input } from '@angular/core';
import { dataOf, type LoadState } from '@shared/models/load-state';
import { MoneyPipe } from '@shared/pipes/money-pipe';
import { ShortDatePipe } from '@shared/pipes/short-date-pipe';
import { Card, EmptyState, ErrorState, Skeleton } from '@shared/ui';
import { type PolicyRow } from '@features/account/data-access/policy-math';

@Component({
  selector: 'app-policy-cards',
  imports: [Card, EmptyState, ErrorState, Skeleton, MoneyPipe, ShortDatePipe],
  templateUrl: './policy-cards.html',
})
export class PolicyCards {
  readonly state = input.required<LoadState<readonly PolicyRow[]>>();

  protected readonly rows = computed(() => dataOf(this.state()));
}
