import { Component, computed, inject } from '@angular/core';
import { SessionStore } from '@core/auth/session-store';
import { Card, Paginator } from '@shared/ui';
import { type AccountSortKey, nextSort, PAGE_SIZES } from './data-access/accounts-query';
import { AccountsStore } from './data-access/accounts-store';
import { WorkQueueStore } from './data-access/work-queue-store';
import { type AccountsFilterValue } from './ui/accounts-filter';
import { AccountsTable } from './ui/accounts-table';
import { AccountsToolbar } from './ui/accounts-toolbar';
import { WorkQueue } from './ui/work-queue';

@Component({
  selector: 'app-dashboard-page',
  imports: [Card, Paginator, AccountsTable, AccountsToolbar, WorkQueue],
  template: `
    <h1 class="sr-only">Dashboard</h1>
    <ui-card heading="Work Queue" class="mb-4">
      <app-work-queue
        [tabs]="queue.tabs()"
        [selected]="queue.tab()"
        [state]="queue.tabState()"
        [currentUser]="session.me()?.name ?? ''"
        (selectedChange)="queue.selectTab($event)"
        (retry)="queue.reload()"
      />
    </ui-card>
    <ui-card heading="My accounts">
      <app-accounts-toolbar
        cardActions
        [query]="accounts.query().q"
        [filter]="filter()"
        (searchChange)="accounts.patchQuery({ q: $event }, { replaceUrl: true })"
        (filterChange)="accounts.patchQuery($event)"
        (resetFilters)="accounts.resetFilters()"
      />
      <app-accounts-table
        [state]="accounts.state()"
        [sort]="accounts.query()"
        [caption]="caption()"
        (sortChange)="sortBy($event)"
        (retry)="accounts.reload()"
        (resetFilters)="accounts.resetFilters()"
      />
      <ui-paginator
        class="pt-4"
        label="Accounts pagination"
        [page]="accounts.query().page"
        [pageCount]="accounts.pageCount()"
        [range]="accounts.rangeLabel()"
        [size]="accounts.query().size"
        [sizes]="pageSizes"
        (pageChange)="accounts.patchQuery({ page: $event })"
        (sizeChange)="accounts.patchQuery({ size: $event })"
      />
    </ui-card>
  `,
})
export class DashboardPage {
  protected readonly accounts = inject(AccountsStore);
  protected readonly queue = inject(WorkQueueStore);
  protected readonly session = inject(SessionStore);
  protected readonly pageSizes = PAGE_SIZES;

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
}
