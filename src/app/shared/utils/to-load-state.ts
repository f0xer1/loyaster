import { type ApiError, isApiError } from '@shared/models/api-error';
import { dataOf, type LoadState } from '@shared/models/load-state';
import { catchError, map, type Observable, of, type OperatorFunction, scan, startWith } from 'rxjs';

const UNKNOWN_ERROR: ApiError = {
  kind: 'server',
  status: 0,
  message: 'Something went wrong. Please try again.',
};

/** Use inside switchMap: errors are caught per request, so the outer stream keeps running. */
export function toLoadState<T>(): OperatorFunction<T, LoadState<T>> {
  return (source: Observable<T>) =>
    source.pipe(
      map((data): LoadState<T> => ({ status: 'success', data })),
      startWith<LoadState<T>>({ status: 'loading' }),
      catchError((error: unknown) =>
        of<LoadState<T>>({
          status: 'error',
          error: isApiError(error) ? error : UNKNOWN_ERROR,
        }),
      ),
    );
}

/** Apply after switchMap: keeps the last data on screen instead of flashing a skeleton. */
export function keepPrevious<T>(): OperatorFunction<LoadState<T>, LoadState<T>> {
  return scan((last: LoadState<T> | undefined, next: LoadState<T>): LoadState<T> => {
    if (next.status === 'success') return next;
    const previous = last ? dataOf(last) : undefined;
    return previous === undefined ? next : { ...next, previous };
  }, undefined) as OperatorFunction<LoadState<T>, LoadState<T>>;
}
