import { Component, computed, input, output } from '@angular/core';
import { outputFromObservable } from '@angular/core/rxjs-interop';
import { debounceTime, map, Subject } from 'rxjs';
import { dataOf, type LoadState } from '@shared/models/load-state';
import { ChoiceMenu, SearchField } from '@shared/ui';
import { computeTotals, type PolicyRow } from '@features/account/utils/policy-math';
import { PoliciesTable } from '../policies-table/policies-table';
import {
  filterPolicies,
  groupPolicies,
  POLICY_GROUP_PARAM,
  POLICY_GROUPINGS,
  type PolicyGroupBy,
  policyFilters,
} from '@features/account/utils/policy-view';

// TOTAL sums the rows shown; cards and exposure keep using every policy.
// Search, filters and grouping live in the URL, like the dashboard tables.
@Component({
  selector: 'app-policies-panel',
  imports: [ChoiceMenu, SearchField, PoliciesTable],
  host: { class: 'grid grid-cols-[minmax(0,1fr)] gap-4' },
  templateUrl: './policies-panel.html',
})
export class PoliciesPanel {
  readonly state = input.required<LoadState<readonly PolicyRow[]>>();
  readonly canEdit = input(false);
  readonly highlightId = input<number | null>(null);
  readonly add = output();
  readonly edit = output<PolicyRow>();
  readonly retry = output();
  readonly term = input('');
  readonly filters = input<readonly string[]>([]);
  readonly groupBy = input<PolicyGroupBy>('none');
  readonly filtersChange = output<readonly string[]>();
  readonly groupByChange = output<PolicyGroupBy>();

  protected readonly groupings = POLICY_GROUPINGS;
  protected readonly typed$ = new Subject<string>();

  readonly termChange = outputFromObservable(
    this.typed$.pipe(
      map((value) => value.trim()),
      debounceTime(300),
    ),
  );

  readonly #rows = computed(() => dataOf(this.state()) ?? []);
  readonly #visible = computed(() => filterPolicies(this.#rows(), this.term(), this.filters()));
  protected readonly filterGroups = computed(() => policyFilters(this.#rows()));
  protected readonly groups = computed(() => groupPolicies(this.#visible(), this.groupBy()));
  protected readonly totals = computed(() => computeTotals(this.#visible()));

  protected setGroupBy([value]: readonly string[]): void {
    this.groupByChange.emit(POLICY_GROUP_PARAM.parse(value));
  }
}
