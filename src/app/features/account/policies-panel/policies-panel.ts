import { Component, computed, input, output, signal } from '@angular/core';
import { dataOf, type LoadState } from '@shared/models/load-state';
import { ChoiceMenu, SearchField } from '@shared/ui';
import { computeTotals, type PolicyRow } from '../data-access/policy-math';
import { PoliciesTable } from '../ui/policies-table';
import {
  filterPolicies,
  groupPolicies,
  POLICY_GROUPINGS,
  type PolicyGroupBy,
  policyFilters,
} from './policy-view';

/**
 * Toolbar and table of the account's policies. Search, filter and grouping are view
 * state of this card only, so they live here, not in the store or the URL. The TOTAL
 * row sums the rows shown; cards and exposure above keep using every policy.
 */
@Component({
  selector: 'app-policies-panel',
  imports: [ChoiceMenu, SearchField, PoliciesTable],
  host: { class: 'grid grid-cols-[minmax(0,1fr)] gap-4' },
  template: `
    <div class="flex flex-wrap items-center gap-2">
      <ui-search-field label="Search policies" [value]="term()" (valueChange)="term.set($event)" />
      <ui-choice-menu
        label="Filter"
        [multiple]="true"
        [groups]="filterGroups()"
        [selected]="filters()"
        (selectedChange)="filters.set($event)"
      />
      <ui-choice-menu
        label="Group"
        icon="layers"
        [groups]="groupings"
        [selected]="[groupBy()]"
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
  protected readonly term = signal('');
  protected readonly filters = signal<readonly string[]>([]);
  protected readonly groupBy = signal<PolicyGroupBy>('none');

  readonly #rows = computed(() => dataOf(this.state()) ?? []);
  readonly #visible = computed(() => filterPolicies(this.#rows(), this.term(), this.filters()));
  protected readonly filterGroups = computed(() => policyFilters(this.#rows()));
  protected readonly groups = computed(() => groupPolicies(this.#visible(), this.groupBy()));
  protected readonly totals = computed(() => computeTotals(this.#visible()));

  protected setGroupBy([value]: readonly string[]): void {
    if (value === 'none' || value === 'status' || value === 'line') this.groupBy.set(value);
  }
}
