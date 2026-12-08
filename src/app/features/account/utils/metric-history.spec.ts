import { metricHistory } from './metric-history';

const account = {
  lossRatio: 25,
  lossRatioTarget: 42,
  premiumGrowth: { yoy: 12.4, actual: 123_000_000, target: 150_000_000 },
  lossRatioHistory: [
    { label: '2024', value: 28 },
    { label: 'Now', value: 25 },
  ],
  premiumHistory: [
    { label: '2024', value: 109_400_000 },
    { label: 'Now', value: 123_000_000 },
  ],
} satisfies Parameters<typeof metricHistory>[0];

describe('metricHistory', () => {
  it('describes the loss ratio against its target, in percent', () => {
    const history = metricHistory(account, 'loss-ratio');
    expect(history.summary).toBe('25% now, against a 42% target.');
    expect(history.points).toBe(account.lossRatioHistory);
    expect(history.format(28)).toBe('28%');
  });

  it('describes premium growth in dollars', () => {
    const history = metricHistory(account, 'premium');
    expect(history.summary).toBe('$123M written, up 12.4% year over year, against a $150M target.');
    expect(history.format(109_400_000)).toBe('$109.4M');
  });
});
