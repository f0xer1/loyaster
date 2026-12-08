import { lossRatioTone, winnabilityScale } from './tone';

describe('lossRatioTone', () => {
  it('maps loss ratio to tone at the thresholds', () => {
    expect(lossRatioTone(34.9)).toBe('success');
    expect(lossRatioTone(35)).toBe('warning');
    expect(lossRatioTone(60)).toBe('warning');
    expect(lossRatioTone(60.1)).toBe('danger');
    expect(lossRatioTone(null)).toBeNull();
  });

  it('ranks winnability levels on a four-step scale', () => {
    expect(winnabilityScale('Weak')).toEqual({ rank: 1, tone: 'danger' });
    expect(winnabilityScale('Very Strong')).toEqual({ rank: 4, tone: 'success' });
  });
});
