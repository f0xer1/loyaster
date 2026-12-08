import { Component, computed, input } from '@angular/core';
import { type WinnabilityLevel } from '@shared/models/account';
import { dataOf, type LoadState } from '@shared/models/load-state';
import { type WinnabilityReport } from '@shared/models/winnability';
import { Bar, Card, ErrorState, Skeleton, WinnabilityBadge } from '@shared/ui';
import { FactorList } from './factor-list';
import { TrendChart } from './trend-chart';

@Component({
  selector: 'app-winnability-panel',
  imports: [Bar, Card, ErrorState, Skeleton, WinnabilityBadge, FactorList, TrendChart],
  template: `
    @let current = state();
    @switch (current.status) {
      @case ('error') {
        <ui-error-state [error]="current.error" />
      }
      @default {
        @if (report(); as data) {
          <div class="grid gap-4 lg:grid-cols-3">
            <ui-card tone="raised" heading="Overall Score" [level]="3">
              <p class="flex flex-wrap items-center gap-3 text-2xl font-bold">
                {{ data.score }}%
                <ui-winnability-badge [level]="level()" class="text-sm font-normal" />
              </p>
            </ui-card>
            <ui-card tone="raised" heading="Historical trend" [level]="3">
              <app-trend-chart [points]="data.history" label="Winnability trend" />
            </ui-card>
            <ui-card tone="raised" heading="Position" [level]="3">
              <ul class="grid gap-2">
                @for (bar of position(); track bar.label) {
                  <li class="grid grid-cols-[minmax(0,1fr)_9rem] items-center gap-3">
                    <ui-bar
                      [value]="bar.value"
                      [thin]="true"
                      [label]="bar.label + ': ' + bar.value + '%'"
                    />
                    <span class="text-xs" [class.text-fg-muted]="!bar.own">
                      {{ bar.label }}: <b>{{ bar.value }}%</b>
                    </span>
                  </li>
                }
              </ul>
            </ui-card>
          </div>
          <div class="mt-4 grid gap-4 lg:grid-cols-2">
            <app-factor-list
              heading="Increasing Winnability"
              [factors]="increasing()"
              tone="success"
            />
            <app-factor-list
              heading="Decreasing Winnability"
              [factors]="decreasing()"
              tone="warning"
            />
          </div>
        } @else {
          <ui-skeleton>
            <div class="grid gap-4 lg:grid-cols-3">
              <div class="ghost h-38 rounded-lg"></div>
              <div class="ghost h-38 rounded-lg"></div>
              <div class="ghost h-38 rounded-lg"></div>
            </div>
            <div class="mt-4 grid gap-4 lg:grid-cols-2">
              <div class="ghost h-72 rounded-lg"></div>
              <div class="ghost h-72 rounded-lg"></div>
            </div>
          </ui-skeleton>
        }
      }
    }
  `,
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
