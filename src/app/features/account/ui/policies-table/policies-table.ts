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
  TableSkeleton,
  StatusDot,
} from '@shared/ui';
import { lossRatioTone } from '@shared/utils/tone';
import { type PoliciesTotals, type PolicyRow } from '@features/account/data-access/policy-math';
import { type PolicyGroup } from '@features/account/policies-panel/policy-view';
import { HIGH_RATE_CHANGE } from './policies-table.constants';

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
    TableSkeleton,
    StatusDot,
  ],
  templateUrl: './policies-table.html',
})
export class PoliciesTable {
  readonly state = input.required<LoadState<readonly PolicyRow[]>>();
  readonly groups = input.required<readonly PolicyGroup[]>();
  readonly totals = input.required<PoliciesTotals>();
  readonly canEdit = input(false);
  readonly highlightId = input<number | null>(null);
  readonly add = output();
  readonly edit = output<PolicyRow>();
  readonly retry = output();

  protected readonly rows = computed(() => dataOf(this.state()));
  protected readonly lossRatioTone = lossRatioTone;
  protected readonly highRate = HIGH_RATE_CHANGE;
}
