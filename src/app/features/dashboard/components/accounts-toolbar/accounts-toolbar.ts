import { Component, computed, input, output } from '@angular/core';
import { outputFromObservable } from '@angular/core/rxjs-interop';
import { Button, ChoiceMenu, Icon, SearchField } from '@shared/ui';
import { debounceTime, map, Subject } from 'rxjs';
import { type AccountGroupKey, type AccountsQuery } from '@features/dashboard/utils/accounts-query';
import { ACCOUNT_COLUMNS } from '@features/dashboard/constants/accounts-columns';
import { AccountsFilter } from '../accounts-filter/accounts-filter';
import { type AccountsFilterValue } from '../accounts-filter/accounts-filter.model';
import {
  ACCOUNT_GROUPINGS,
  groupChoice,
  groupFromChoice,
} from '@features/dashboard/utils/accounts-groups';
import { DEFAULT_SORT, SORT_CHOICES } from './accounts-toolbar.constants';
import { type SortChoice } from './accounts-toolbar.model';

@Component({
  selector: 'app-accounts-toolbar',
  imports: [AccountsFilter, Button, ChoiceMenu, Icon, SearchField],
  host: { class: 'flex flex-wrap items-center gap-2' },
  templateUrl: './accounts-toolbar.html',
})
export class AccountsToolbar {
  readonly query = input.required<string>();
  readonly filter = input.required<AccountsFilterValue>();
  readonly filterChange = output<AccountsFilterValue>();
  readonly sort = input.required<Pick<AccountsQuery, 'sort' | 'order'>>();
  readonly sortChange = output<SortChoice>();
  readonly groupBy = input.required<AccountGroupKey | null>();
  readonly groupChange = output<AccountGroupKey | null>();
  readonly create = output();
  readonly resetFilters = output();

  protected readonly typed$ = new Subject<string>();
  protected readonly sortChoices = SORT_CHOICES;
  protected readonly groupings = ACCOUNT_GROUPINGS;
  protected readonly groupChoice = groupChoice;
  protected readonly groupFromChoice = groupFromChoice;

  protected readonly sortSelection = computed(() => {
    const { sort, order } = this.sort();
    return sort ? [sort, order] : [DEFAULT_SORT];
  });

  protected emitSort(selection: readonly string[]): void {
    const sort =
      ACCOUNT_COLUMNS.find((column) => column.sortKey && selection.includes(column.sortKey))
        ?.sortKey ?? null;
    this.sortChange.emit({ sort, order: selection.includes('desc') ? 'desc' : 'asc' });
  }

  readonly searchChange = outputFromObservable(
    this.typed$.pipe(
      map((value) => value.trim()),
      debounceTime(300),
    ),
  );

  protected readonly hasActiveFilters = computed(
    () => this.query() !== '' || this.filter().status.length + this.filter().appetite.length > 0,
  );
}
