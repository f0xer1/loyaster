import { CdkMenuTrigger } from '@angular/cdk/menu';
import { Component, computed, input, output } from '@angular/core';
import { RouterLink } from '@angular/router';
import { type AccountRow } from '@shared/models/account';
import { dataOf, type LoadState } from '@shared/models/load-state';
import { type Page } from '@shared/models/page';
import { MoneyPipe } from '@shared/pipes/money-pipe';
import { PercentValuePipe } from '@shared/pipes/percent-value-pipe';
import { ShortDatePipe } from '@shared/pipes/short-date-pipe';
import {
  Badge,
  EmptyState,
  ErrorState,
  Icon,
  IconButton,
  Menu,
  MenuItem,
  RowLink,
  Skeleton,
  SortButton,
  type SortDirection,
  StatusDot,
  WinnabilityBadge,
} from '@shared/ui';
import { lossRatioTone } from '@shared/utils/tone';
import {
  type AccountGroupKey,
  type AccountSortKey,
  type AccountsQuery,
} from '../data-access/accounts-query';
import { groupAccounts } from './accounts-groups';
import { ACCOUNT_COLUMNS, type AccountColumn } from './accounts-columns';

@Component({
  selector: 'app-accounts-table',
  imports: [
    RouterLink,
    CdkMenuTrigger,
    Menu,
    MenuItem,
    MoneyPipe,
    PercentValuePipe,
    ShortDatePipe,
    Badge,
    EmptyState,
    ErrorState,
    Icon,
    IconButton,
    RowLink,
    Skeleton,
    SortButton,
    StatusDot,
    WinnabilityBadge,
  ],
  templateUrl: './accounts-table.html',
})
export class AccountsTable {
  readonly state = input.required<LoadState<Page<AccountRow>>>();
  readonly sort = input.required<Pick<AccountsQuery, 'sort' | 'order'>>();
  /** Groups the rows of the page; null keeps one list. */
  readonly groupBy = input<AccountGroupKey | null>(null);
  /** Read by screen readers before the table, e.g. "My accounts, page 2 of 3". */
  readonly caption = input.required<string>();
  readonly sortChange = output<AccountSortKey>();
  readonly retry = output();
  readonly resetFilters = output();

  protected readonly columns = ACCOUNT_COLUMNS;
  protected readonly rows = computed(() => dataOf(this.state())?.items);
  protected readonly groups = computed(() => groupAccounts(this.rows() ?? [], this.groupBy()));
  protected readonly lossRatioTone = lossRatioTone;

  protected direction(column: AccountColumn): SortDirection | null {
    if (!column.sortKey) return null;
    const { sort, order } = this.sort();
    if (sort !== column.sortKey) return 'none';
    return order === 'asc' ? 'ascending' : 'descending';
  }
}
