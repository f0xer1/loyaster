import { Component, computed, input } from '@angular/core';
import { type NewsItem } from '@shared/models/account';
import { dataOf, type LoadState } from '@shared/models/load-state';
import { ShortDatePipe } from '@shared/pipes/short-date-pipe';
import { EmptyState, ErrorState, Skeleton } from '@shared/ui';
import { TONE_SOLID } from '@shared/ui/constants/tone-classes';

@Component({
  selector: 'app-market-news',
  imports: [ShortDatePipe, Skeleton, ErrorState, EmptyState],
  templateUrl: './market-news.html',
})
export class MarketNews {
  readonly state = input.required<LoadState<readonly NewsItem[]>>();

  protected readonly items = computed(() => dataOf(this.state()));
  protected readonly dot = TONE_SOLID;
}
