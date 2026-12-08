import { type AbstractControl, type AsyncValidatorFn, type ValidationErrors } from '@angular/forms';
import { catchError, map, type Observable, of, switchMap, timer } from 'rxjs';
import { normalizePolicyNo } from './policy-form-model';

export const UNIQUE_CHECK_DEBOUNCE_MS = 300;

// Angular drops the previous check per keystroke, so the timer debounces; a failed check blocks submit.
export function uniquePolicyNoValidator(
  isUnique: (policyNo: string, excludeId?: number) => Observable<boolean>,
  excludeId?: () => number | undefined,
): AsyncValidatorFn {
  return (control: AbstractControl<string>): Observable<ValidationErrors | null> => {
    const policyNo = normalizePolicyNo(control.value);
    if (!policyNo) return of(null);
    return timer(UNIQUE_CHECK_DEBOUNCE_MS).pipe(
      switchMap(() => isUnique(policyNo, excludeId?.())),
      map((unique) => (unique ? null : { notUnique: true })),
      catchError(() => of({ uniqueCheckFailed: true })),
    );
  };
}
