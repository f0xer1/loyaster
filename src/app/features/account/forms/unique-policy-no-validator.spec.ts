import { FormControl, Validators } from '@angular/forms';
import { type Observable, of, throwError } from 'rxjs';
import { UNIQUE_CHECK_DEBOUNCE_MS, uniquePolicyNoValidator } from './unique-policy-no-validator';

describe('uniquePolicyNoValidator', () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  function controlWith(isUnique: (policyNo: string, excludeId?: number) => Observable<boolean>) {
    const check = vi.fn(isUnique);
    const control = new FormControl('', {
      nonNullable: true,
      validators: [Validators.required],
      asyncValidators: [uniquePolicyNoValidator(check, () => 5001)],
    });
    return { control, check };
  }

  it('debounces, reports pending and flags a taken number', () => {
    const { control, check } = controlWith(() => of(false));

    control.setValue('1703');
    control.setValue('17030212');
    expect(control.pending).toBe(true);

    vi.advanceTimersByTime(UNIQUE_CHECK_DEBOUNCE_MS - 1);
    expect(check).not.toHaveBeenCalled();

    vi.advanceTimersByTime(1);
    expect(check).toHaveBeenCalledExactlyOnceWith('17030212', 5001);
    expect(control.errors).toEqual({ notUnique: true });
  });

  it('accepts a free number and blocks submit when the check fails', () => {
    const free = controlWith(() => of(true));
    free.control.setValue('pl-2026-0042');
    vi.advanceTimersByTime(UNIQUE_CHECK_DEBOUNCE_MS);
    expect(free.check).toHaveBeenCalledWith('PL-2026-0042', 5001);
    expect(free.control.valid).toBe(true);

    const broken = controlWith(() => throwError(() => new Error('offline')));
    broken.control.setValue('PL-2026-0043');
    vi.advanceTimersByTime(UNIQUE_CHECK_DEBOUNCE_MS);
    expect(broken.control.errors).toEqual({ uniqueCheckFailed: true });
  });
});
