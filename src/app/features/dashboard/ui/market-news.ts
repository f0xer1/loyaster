import { Component, computed, input } from '@angular/core';
import { type NewsItem } from '@shared/models/account';
import { dataOf, type LoadState } from '@shared/models/load-state';
import { ShortDatePipe } from '@shared/pipes/short-date-pipe';
import { EmptyState, ErrorState, Skeleton } from '@shared/ui';
import { TONE_SOLID } from '@shared/ui/tone-classes';

@Component({
  selector: 'app-market-news',
  imports: [ShortDatePipe, Skeleton, ErrorState, EmptyState],
  template: `
    @let current = state();
    @switch (current.status) {
      @case ('error') {
        <ui-error-state [error]="current.error" />
      }
      @default {
        @if (items(); as list) {
          <ul>
            @for (item of list; track item.id) {
              <li class="flex gap-3 border-b border-line py-2 last:border-b-0">
                <span
                  aria-hidden="true"
                  class="mt-1 size-3 shrink-0 rounded-full"
                  [class]="dot[item.tone]"
                ></span>
                <span class="grid gap-0.5">
                  {{ item.title }}
                  <span class="text-xs text-fg-muted">
                    {{ item.source }} · {{ item.publishedAt | shortDate }}
                  </span>
                </span>
              </li>
            } @empty {
              <ui-empty-state title="No news today" icon="check" />
            }
          </ul>
        } @else {
          <ui-skeleton [rows]="3" size="line" />
        }
      }
    }
  `,
})
export class MarketNews {
  readonly state = input.required<LoadState<readonly NewsItem[]>>();

  protected readonly items = computed(() => dataOf(this.state()));
  protected readonly dot = TONE_SOLID;
}
