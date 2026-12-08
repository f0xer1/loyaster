import { Component, computed, input, output } from '@angular/core';
import { outputFromObservable } from '@angular/core/rxjs-interop';
import { Button, Icon } from '@shared/ui';
import { debounceTime, map, Subject } from 'rxjs';
import { AccountsFilter, type AccountsFilterValue } from './accounts-filter';

/** Search, filter and reset for "My accounts". Emits intents; the page writes the URL. */
@Component({
  selector: 'app-accounts-toolbar',
  imports: [AccountsFilter, Button, Icon],
  host: { class: 'flex flex-wrap items-center gap-2' },
  template: `
    <label class="relative">
      <span class="sr-only">Search accounts</span>
      <ui-icon
        name="search"
        [size]="14"
        class="pointer-events-none absolute top-1/2 left-2.5 -translate-y-1/2 text-fg-muted"
      />
      <input
        type="search"
        placeholder="Search"
        class="h-7 w-56 rounded-full border border-line bg-surface-input pr-3 pl-8 text-xs placeholder:text-fg-muted"
        [value]="query()"
        (input)="typed$.next(valueOf($event))"
      />
    </label>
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

  protected valueOf(event: Event): string {
    return (event.target as HTMLInputElement).value;
  }
}
