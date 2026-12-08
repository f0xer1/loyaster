import { Component, computed, input } from '@angular/core';
import { type WinnabilityLevel } from '@shared/models/account';
import { dataOf, type LoadState } from '@shared/models/load-state';
import { type WinnabilityReport } from '@shared/models/winnability';
import { Bar, Card, ErrorState, Skeleton, WinnabilityBadge } from '@shared/ui';
import { FactorList } from '../factor-list/factor-list';
import { TrendChart } from '../trend-chart/trend-chart';

@Component({
  selector: 'app-winnability-panel',
  imports: [Bar, Card, ErrorState, Skeleton, WinnabilityBadge, FactorList, TrendChart],
  templateUrl: './winnability-panel.html',
})
export class WinnabilityPanel {
  readonly state = input.required<LoadState<WinnabilityReport>>();
  readonly level = input.required<WinnabilityLevel>();

  protected readonly report = computed(() => dataOf(this.state()));
  protected readonly position = computed(() => {
    const report = this.report();
    if (!report) return [];
    return [
      { label: 'Your score', value: report.score, own: true },
      { label: 'Market avg', value: report.marketAvg, own: false },
      { label: 'Top competitor', value: report.topCompetitor, own: false },
    ];
  });
  protected readonly increasing = computed(() =>
    (this.report()?.factors ?? []).filter((factor) => factor.impact > 0),
  );
  protected readonly decreasing = computed(() =>
    (this.report()?.factors ?? []).filter((factor) => factor.impact < 0),
  );
}
