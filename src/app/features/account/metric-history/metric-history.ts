import { type Account } from '@shared/models/account';
import { type TrendPoint } from '@shared/models/trend';
import { formatMoney, formatPercent } from '@shared/utils/format';

export type HistoryMetric = 'loss-ratio' | 'premium';

/** What the history dialog shows for one metric of one account. */
export interface MetricHistory {
  readonly title: string;
  readonly summary: string;
  readonly points: readonly TrendPoint[];
  readonly format: (value: number) => string;
}

type HistorySource = Pick<
  Account,
  'lossRatio' | 'lossRatioTarget' | 'premiumGrowth' | 'lossRatioHistory' | 'premiumHistory'
>;

export function metricHistory(account: HistorySource, metric: HistoryMetric): MetricHistory {
  if (metric === 'loss-ratio') {
    return {
      title: 'Loss ratio history',
      summary: `${formatPercent(account.lossRatio)} now, against a ${formatPercent(account.lossRatioTarget)} target.`,
      points: account.lossRatioHistory,
      format: (value) => formatPercent(value),
    };
  }
  const { yoy, actual, target } = account.premiumGrowth;
  return {
    title: 'Premium trend',
    summary: `${formatMoney(actual)} written, up ${formatPercent(yoy)} year over year, against a ${formatMoney(target)} target.`,
    points: account.premiumHistory,
    format: (value) => formatMoney(value),
  };
}
