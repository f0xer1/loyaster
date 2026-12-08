import { CdkMenuTrigger } from '@angular/cdk/menu';
import { Component, computed, input, output } from '@angular/core';
import { dataOf, type LoadState } from '@shared/models/load-state';
import { MoneyPipe } from '@shared/pipes/money-pipe';
import { PercentValuePipe } from '@shared/pipes/percent-value-pipe';
import { ShortDatePipe } from '@shared/pipes/short-date-pipe';
import {
  Badge,
  Button,
  EmptyState,
  ErrorState,
  Icon,
  IconButton,
  Menu,
  MenuItem,
  Skeleton,
  StatusDot,
} from '@shared/ui';
import { lossRatioTone } from '@shared/utils/tone';
import { type PoliciesTotals, type PolicyRow } from '../data-access/policy-math';
import { type PolicyGroup } from '../policies-panel/policy-view';

/** A rate increase above this is flagged in red. */
const HIGH_RATE_CHANGE = 5;

@Component({
  selector: 'app-policies-table',
  imports: [
    CdkMenuTrigger,
    Menu,
    MenuItem,
    MoneyPipe,
    PercentValuePipe,
    ShortDatePipe,
    Badge,
    Button,
    EmptyState,
    ErrorState,
    Icon,
    IconButton,
    Skeleton,
    StatusDot,
  ],
  templateUrl: './policies-table.html',
})
export class PoliciesTable {
  /** All policies; decides between loading, error, "no policies yet" and the table. */
  readonly state = input.required<LoadState<readonly PolicyRow[]>>();
  /** The rows to show after search and filters, grouped; a group without label is ungrouped. */
  readonly groups = input.required<readonly PolicyGroup[]>();
  /** Totals of the rows shown. */
  readonly totals = input.required<PoliciesTotals>();
  readonly canEdit = input(false);
  /** Row saved last; highlighted so the user sees where it went. */
  readonly highlightId = input<number | null>(null);
  readonly add = output();
  readonly edit = output<PolicyRow>();
  readonly retry = output();

  protected readonly rows = computed(() => dataOf(this.state()));
  protected readonly lossRatioTone = lossRatioTone;
  protected readonly highRate = HIGH_RATE_CHANGE;
}
