import { Component, computed, input, output } from '@angular/core';
import { type Account } from '@shared/models/account';
import { MoneyPipe } from '@shared/pipes/money-pipe';
import { Card, WinnabilityBadge } from '@shared/ui';
import { formatPercent } from '@shared/utils/format';
import { lossRatioTone } from '@shared/utils/tone';
import { TONE_TEXT } from '@shared/ui/tone-classes';
import { type ExposureSlice } from '../data-access/policy-math';
import { type HistoryMetric } from '../metric-history/metric-history';
import { ExposureChart } from './exposure-chart';

@Component({
  selector: 'app-metric-cards',
  imports: [Card, WinnabilityBadge, ExposureChart, MoneyPipe],
  host: {
    class: 'grid gap-4 md:grid-cols-2 xl:grid-cols-[repeat(3,minmax(0,1fr))_minmax(0,1.25fr)]',
  },
  template: `
    <ui-card heading="Winnability" [level]="3">
      <ui-winnability-badge cardActions [level]="account().winnability" [showLabel]="false" />
      <p class="text-2xl font-bold">{{ account().winnability }}</p>
      <button type="button" class="mt-4 text-link hover:underline" (click)="seeFactors.emit()">
        See all factors <span aria-hidden="true">→</span>
      </button>
    </ui-card>
    <ui-card heading="Loss Ratio" [level]="3">
      <p class="text-2xl font-bold">
        <span [class]="lossRatioClass()">{{ lossRatio() }}</span>
        <small class="text-sm font-normal text-fg-muted">
          vs {{ account().lossRatioTarget }}% target
        </small>
      </p>
      <button
        type="button"
        aria-haspopup="dialog"
        class="mt-4 text-link hover:underline"
        (click)="viewHistory.emit('loss-ratio')"
      >
        View history <span aria-hidden="true">→</span>
      </button>
    </ui-card>
    <ui-card heading="Premium Growth" [level]="3">
      <p class="text-2xl font-bold">
        {{ account().premiumGrowth.yoy }}%
        <small class="text-sm font-normal text-fg-muted">YoY increase</small>
      </p>
      <p class="mt-1 text-fg-muted">
        {{ account().premiumGrowth.actual | money }} vs
        {{ account().premiumGrowth.target | money }} target
      </p>
      <button
        type="button"
        aria-haspopup="dialog"
        class="mt-4 text-link hover:underline"
        (click)="viewHistory.emit('premium')"
      >
        View trend <span aria-hidden="true">→</span>
      </button>
    </ui-card>
    <ui-card heading="Exposure Distribution" [level]="3">
      <app-exposure-chart [slices]="exposure()" />
    </ui-card>
  `,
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
