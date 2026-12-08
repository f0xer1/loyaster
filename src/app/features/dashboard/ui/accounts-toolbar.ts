import { Component, computed, input, output } from '@angular/core';
import { outputFromObservable } from '@angular/core/rxjs-interop';
import { Button, type ChoiceGroup, ChoiceMenu, Icon, SearchField } from '@shared/ui';
import { debounceTime, map, Subject } from 'rxjs';
import {
  type AccountGroupKey,
  type AccountSortKey,
  type AccountsQuery,
  type SortOrder,
} from '../data-access/accounts-query';
import { ACCOUNT_COLUMNS } from './accounts-columns';
import { AccountsFilter, type AccountsFilterValue } from './accounts-filter';
import { ACCOUNT_GROUPINGS, groupChoice, groupFromChoice } from './accounts-groups';

const DEFAULT_SORT = 'default';

/** The same sortable columns as the table headers, plus the order. */
const SORT_CHOICES: readonly ChoiceGroup[] = [
  {
    label: 'Sort by',
    choices: [
      { value: DEFAULT_SORT, label: 'Default order' },
      ...ACCOUNT_COLUMNS.flatMap((column) =>
        column.sortKey ? [{ value: column.sortKey, label: column.label }] : [],
      ),
    ],
  },
  {
    label: 'Order',
    choices: [
      { value: 'asc', label: 'Ascending' },
      { value: 'desc', label: 'Descending' },
    ],
  },
];

export interface SortChoice {
  readonly sort: AccountSortKey | null;
  readonly order: SortOrder;
}

/**
 * Search, filter, sort, group and reset for "My accounts", and "+ New". Emits intents;
 * the page writes the URL.
 */
@Component({
  selector: 'app-accounts-toolbar',
  imports: [AccountsFilter, Button, ChoiceMenu, Icon, SearchField],
  host: { class: 'flex flex-wrap items-center gap-2' },
  template: `
    <ui-search-field
      label="Search accounts"
      [value]="query()"
      (valueChange)="typed$.next($event)"
    />
    <app-accounts-filter [value]="filter()" (apply)="filterChange.emit($event)" />
    <ui-choice-menu
      label="Sort"
      icon="arrow-up-down"
      [groups]="sortChoices"
      [selected]="sortSelection()"
      (selectedChange)="emitSort($event)"
    />
    <ui-choice-menu
      label="Group"
      icon="layers"
      [groups]="groupings"
      [selected]="[groupChoice(groupBy())]"
      (selectedChange)="groupChange.emit(groupFromChoice($event[0]))"
    />
    <button type="button" uiButton size="sm" (click)="create.emit()">
      <ui-icon name="plus" [size]="14" />
      New
    </button>
    @if (hasActiveFilters()) {
      <button type="button" uiButton variant="ghost" size="sm" (click)="resetFilters.emit()">
        <ui-icon name="close" [size]="14" />
        Reset
      </button>
    }
  `,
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

  /** The order only shows while a field is chosen. */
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

  /** Fires 300 ms after the user stops typing; outputFromObservable unsubscribes on destroy. */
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
