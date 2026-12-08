import { Component, computed, input, output } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { queryState } from '@core/navigation/query-state';
import { textParam } from '@shared/utils/query-codec';
import { debounceTime, map, Subject } from 'rxjs';
import { dataOf, type LoadState } from '@shared/models/load-state';
import { ChoiceMenu, SearchField } from '@shared/ui';
import { computeTotals, type PolicyRow } from '../data-access/policy-math';
import { PoliciesTable } from '../ui/policies-table';
import {
  filterPolicies,
  groupPolicies,
  POLICY_FILTER_PARAM,
  POLICY_GROUP_PARAM,
  POLICY_GROUPINGS,
  policyFilters,
} from './policy-view';

// TOTAL sums the rows shown; cards and exposure keep using every policy.
// Search, filters and grouping live in the URL, like the dashboard tables.
@Component({
  selector: 'app-policies-panel',
  imports: [ChoiceMenu, SearchField, PoliciesTable],
  host: { class: 'grid grid-cols-[minmax(0,1fr)] gap-4' },
  template: `
    <div class="flex flex-wrap items-center gap-2">
      <ui-search-field
        label="Search policies"
        [value]="term.value()"
        (valueChange)="typed$.next($event)"
      />
      <ui-choice-menu
        label="Filter"
        [multiple]="true"
        [groups]="filterGroups()"
        [selected]="filters.value()"
        (selectedChange)="filters.set($event)"
      />
      <ui-choice-menu
        label="Group"
        icon="layers"
        [groups]="groupings"
        [selected]="[groupBy.value()]"
        (selectedChange)="setGroupBy($event)"
      />
    </div>
    <app-policies-table
      [state]="state()"
      [groups]="groups()"
      [totals]="totals()"
      [canEdit]="canEdit()"
      [highlightId]="highlightId()"
      (add)="add.emit()"
      (edit)="edit.emit($event)"
      (retry)="retry.emit()"
    />
  `,
})
export class PoliciesPanel {
  readonly state = input.required<LoadState<readonly PolicyRow[]>>();
  readonly canEdit = input(false);
  readonly highlightId = input<number | null>(null);
  readonly add = output();
  readonly edit = output<PolicyRow>();
  readonly retry = output();

  protected readonly groupings = POLICY_GROUPINGS;
  protected readonly term = queryState('policyQ', textParam);
  protected readonly filters = queryState('policyFilter', POLICY_FILTER_PARAM);
  protected readonly groupBy = queryState('policyGroup', POLICY_GROUP_PARAM);
  protected readonly typed$ = new Subject<string>();

  readonly #rows = computed(() => dataOf(this.state()) ?? []);
  readonly #visible = computed(() =>
    filterPolicies(this.#rows(), this.term.value(), this.filters.value()),
  );
  protected readonly filterGroups = computed(() => policyFilters(this.#rows()));
  protected readonly groups = computed(() => groupPolicies(this.#visible(), this.groupBy.value()));
  protected readonly totals = computed(() => computeTotals(this.#visible()));

  constructor() {
    // Each keystroke would be a navigation; replaceUrl keeps typing out of history.
    this.typed$
      .pipe(
        map((value) => value.trim()),
        debounceTime(300),
        takeUntilDestroyed(),
      )
      .subscribe((value) => {
        this.term.set(value, { replaceUrl: true });
      });
  }

  protected setGroupBy([value]: readonly string[]): void {
    this.groupBy.set(POLICY_GROUP_PARAM.parse(value));
  }
}
