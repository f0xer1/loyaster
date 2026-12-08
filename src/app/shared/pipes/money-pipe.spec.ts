import { MoneyPipe } from './money-pipe';

describe('MoneyPipe', () => {
  const pipe = new MoneyPipe();

  it('formats compact and full amounts', () => {
    expect(pipe.transform(2_300_000)).toBe('$2.3M');
    expect(pipe.transform(875_000)).toBe('$875K');
    expect(pipe.transform(64_829.83, 'full')).toBe('$64,829.83');
    expect(pipe.transform(992_500, 'full')).toBe('$992,500');
    expect(pipe.transform(null)).toBe('—');
  });
});
