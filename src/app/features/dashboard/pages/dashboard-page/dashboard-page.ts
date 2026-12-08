import { Component, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { SessionStore } from '@core/auth/session-store';
import { ToastService } from '@core/toast/toast-service';
import { Card, Paginator } from '@shared/ui';
import { toLoadState } from '@shared/utils/to-load-state';
import { PAGE_SIZES } from '@features/dashboard/utils/accounts-query';
import { AccountsStore } from '@features/dashboard/store/accounts-store';
import { DashboardApi } from '@features/dashboard/services/dashboard-api';
import { WorkQueueStore } from '@features/dashboard/store/work-queue-store';
import { AccountsTable } from '@features/dashboard/components/accounts-table/accounts-table';
import { AccountsToolbar } from '@features/dashboard/components/accounts-toolbar/accounts-toolbar';
import { MarketNews } from '@features/dashboard/components/market-news/market-news';
import { PortfolioGoals } from '@features/dashboard/components/portfolio-goals/portfolio-goals';
import { QuickActions } from '@features/dashboard/components/quick-actions/quick-actions';
import { type QuickAction } from '@features/dashboard/components/quick-actions/quick-actions.model';
import { WorkQueue } from '@features/dashboard/components/work-queue/work-queue';
import { LOADING } from './dashboard-page.constants';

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

  protected readonly caption = computed(
    () => `My accounts, page ${this.accounts.query().page} of ${this.accounts.pageCount()}`,
  );

  protected runQuickAction(action: QuickAction | 'New account'): void {
    this.#toasts.info(`${action} is not part of this demo.`);
  }
}
