import { Component, computed, input, output } from '@angular/core';
import { outputFromObservable } from '@angular/core/rxjs-interop';
import { Button, Icon, SearchField } from '@shared/ui';
import { debounceTime, map, Subject } from 'rxjs';
import { AccountsFilter, type AccountsFilterValue } from './accounts-filter';

/** Search, filter and reset for "My accounts". Emits intents; the page writes the URL. */
@Component({
  selector: 'app-accounts-toolbar',
  imports: [AccountsFilter, Button, Icon, SearchField],
  host: { class: 'flex flex-wrap items-center gap-2' },
  template: `
    <ui-search-field
      label="Search accounts"
      [value]="query()"
      (valueChange)="typed$.next($event)"
    />
    <app-accounts-filter [value]="filter()" (apply)="filterChange.emit($event)" />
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
  readonly resetFilters = output();

  protected readonly typed$ = new Subject<string>();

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
