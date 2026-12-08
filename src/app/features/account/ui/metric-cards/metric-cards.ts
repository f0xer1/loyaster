import { Component, computed, input, output } from '@angular/core';
import { type Account } from '@shared/models/account';
import { MoneyPipe } from '@shared/pipes/money-pipe';
import { Card, WinnabilityBadge } from '@shared/ui';
import { formatPercent } from '@shared/utils/format';
import { lossRatioTone } from '@shared/utils/tone';
import { TONE_TEXT } from '@shared/ui/tone-classes';
import { type ExposureSlice } from '@features/account/data-access/policy-math';
import { type HistoryMetric } from '@features/account/metric-history/metric-history';
import { ExposureChart } from '../exposure-chart/exposure-chart';

@Component({
  selector: 'app-metric-cards',
  imports: [Card, WinnabilityBadge, ExposureChart, MoneyPipe],
  host: {
    class: 'grid gap-4 md:grid-cols-2 xl:grid-cols-[repeat(3,minmax(0,1fr))_minmax(0,1.25fr)]',
  },
  templateUrl: './metric-cards.html',
})
export class MetricCards {
  readonly account = input.required<Account>();
  readonly exposure = input.required<readonly ExposureSlice[] | null>();
  readonly seeFactors = output();
  readonly viewHistory = output<HistoryMetric>();

  protected readonly lossRatio = computed(() => formatPercent(this.account().lossRatio));
  protected readonly lossRatioClass = computed(() => {
    const tone = lossRatioTone(this.account().lossRatio);
    return tone ? TONE_TEXT[tone] : '';
  });
}
