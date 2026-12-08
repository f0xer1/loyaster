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
  TableSkeleton,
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
} from '@features/dashboard/utils/accounts-query';
import { groupAccounts } from '@features/dashboard/utils/accounts-groups';
import {
  ACCOUNT_COLUMNS,
  type AccountColumn,
} from '@features/dashboard/constants/accounts-columns';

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
    TableSkeleton,
    SortButton,
    StatusDot,
    WinnabilityBadge,
  ],
  templateUrl: './accounts-table.html',
})
export class AccountsTable {
  readonly state = input.required<LoadState<Page<AccountRow>>>();
  readonly sort = input.required<Pick<AccountsQuery, 'sort' | 'order'>>();
  readonly pageSize = input(10);
  readonly groupBy = input<AccountGroupKey | null>(null);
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
