import { Component, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { SessionStore } from '@core/auth/session-store';
import { ToastService } from '@core/toast/toast-service';
import { type LoadState } from '@shared/models/load-state';
import { Card, Paginator } from '@shared/ui';
import { toLoadState } from '@shared/utils/to-load-state';
import { type AccountSortKey, nextSort, PAGE_SIZES } from './data-access/accounts-query';
import { AccountsStore } from './data-access/accounts-store';
import { DashboardApi } from './data-access/dashboard-api';
import { WorkQueueStore } from './data-access/work-queue-store';
import { type AccountsFilterValue } from './ui/accounts-filter';
import { AccountsTable } from './ui/accounts-table';
import { AccountsToolbar } from './ui/accounts-toolbar';
import { MarketNews } from './ui/market-news';
import { PortfolioGoals } from './ui/portfolio-goals';
import { type QuickAction, QuickActions } from './ui/quick-actions';
import { WorkQueue } from './ui/work-queue';

const LOADING = { status: 'loading' } as const satisfies LoadState<never>;

@Component({
  selector: 'app-dashboard-page',
  imports: [
    Card,
    Paginator,
    AccountsTable,
    AccountsToolbar,
    WorkQueue,
    PortfolioGoals,
    QuickActions,
    MarketNews,
  ],
  templateUrl: './dashboard-page.html',
})
export class DashboardPage {
  protected readonly accounts = inject(AccountsStore);
  protected readonly queue = inject(WorkQueueStore);
  protected readonly session = inject(SessionStore);
  readonly #toasts = inject(ToastService);
  readonly #api = inject(DashboardApi);

  protected readonly pageSizes = PAGE_SIZES;
  protected readonly goals = toSignal(this.#api.goals().pipe(toLoadState()), {
    initialValue: LOADING,
  });
  protected readonly news = toSignal(this.#api.news().pipe(toLoadState()), {
    initialValue: LOADING,
  });

  protected readonly filter = computed<AccountsFilterValue>(() => ({
    status: this.accounts.query().status,
    appetite: this.accounts.query().appetite,
  }));
  protected readonly caption = computed(
    () => `My accounts, page ${this.accounts.query().page} of ${this.accounts.pageCount()}`,
  );

  protected sortBy(key: AccountSortKey): void {
    this.accounts.patchQuery(nextSort(this.accounts.query(), key));
  }

  protected runQuickAction(action: QuickAction): void {
    this.#toasts.info(`${action} is not part of this demo.`);
  }
}
