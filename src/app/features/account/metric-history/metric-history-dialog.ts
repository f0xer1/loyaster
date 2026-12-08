import { DIALOG_DATA, DialogRef } from '@angular/cdk/dialog';
import { Component, inject } from '@angular/core';
import { Icon, IconButton } from '@shared/ui';
import { TrendChart } from '../ui/trend-chart';
import { type MetricHistory } from './metric-history';

export const METRIC_HISTORY_TITLE_ID = 'metric-history-title';

/** Chart of one metric over the years, with the same numbers as a table. */
@Component({
  selector: 'app-metric-history-dialog',
  imports: [TrendChart, Icon, IconButton],
  template: `
    <section
      class="w-[min(36rem,calc(100vw-2rem))] rounded-lg border border-line bg-surface shadow-2xl shadow-black/50"
    >
      <header class="flex items-center justify-between border-b border-line px-5 py-4">
        <h2 [id]="titleId" class="text-lg font-semibold">{{ history.title }}</h2>
        <button type="button" uiIconButton aria-label="Close" (click)="ref.close()">
          <ui-icon name="close" />
        </button>
      </header>
      <div class="grid gap-5 px-5 py-4">
        <p class="text-fg-secondary">{{ history.summary }}</p>
        <app-trend-chart
          [points]="history.points"
          [label]="history.title"
          [format]="history.format"
          [tall]="true"
        />
        <table class="w-full border-collapse tabular">
          <caption class="sr-only">
            {{
              history.title
            }}
            by year
          </caption>
          <thead>
            <tr>
              @for (point of history.points; track point.label) {
                <th
                  scope="col"
                  class="border-b border-line px-2 py-2 text-right text-2xs font-medium tracking-wide text-fg-muted uppercase"
                >
                  {{ point.label }}
                </th>
              }
            </tr>
          </thead>
          <tbody>
            <tr>
              @for (point of history.points; track point.label) {
                <td class="px-2 py-2 text-right" [class.font-bold]="$last">
                  {{ history.format(point.value) }}
                </td>
              }
            </tr>
          </tbody>
        </table>
      </div>
    </section>
  `,
})
export class MetricHistoryDialog {
  protected readonly history = inject<MetricHistory>(DIALOG_DATA);
  protected readonly ref = inject(DialogRef);
  protected readonly titleId = METRIC_HISTORY_TITLE_ID;
}
