import { DIALOG_DATA, DialogRef } from '@angular/cdk/dialog';
import { Component, inject } from '@angular/core';
import { Icon, IconButton } from '@shared/ui';
import { TrendChart } from '@features/account/ui/trend-chart/trend-chart';
import { type MetricHistory } from '../metric-history';

export const METRIC_HISTORY_TITLE_ID = 'metric-history-title';

@Component({
  selector: 'app-metric-history-dialog',
  imports: [TrendChart, Icon, IconButton],
  templateUrl: './metric-history-dialog.html',
})
export class MetricHistoryDialog {
  protected readonly history = inject<MetricHistory>(DIALOG_DATA);
  protected readonly ref = inject(DialogRef);
  protected readonly titleId = METRIC_HISTORY_TITLE_ID;
}
