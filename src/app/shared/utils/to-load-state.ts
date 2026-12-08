import { type ApiError, isApiError } from '@shared/models/api-error';
import { dataOf, type LoadState } from '@shared/models/load-state';
import { catchError, map, type Observable, of, type OperatorFunction, scan, startWith } from 'rxjs';

const UNKNOWN_ERROR: ApiError = {
  kind: 'server',
  status: 0,
  message: 'Something went wrong. Please try again.',
};

/**
 * Turns one request into a stream of load states: loading, then success or error.
 * Use it inside switchMap: the error is caught per request, so the outer stream
 * (the query or reload trigger) keeps running and the next request still happens.
 */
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

/**
 * Carries the last successful data into the following loading and error states,
 * so a table keeps its rows while the next page loads instead of flashing a skeleton.
 * Apply it after switchMap, on the outer stream.
 */
export function keepPrevious<T>(): OperatorFunction<LoadState<T>, LoadState<T>> {
  return scan((last: LoadState<T> | undefined, next: LoadState<T>): LoadState<T> => {
    if (next.status === 'success') return next;
    const previous = last ? dataOf(last) : undefined;
    return previous === undefined ? next : { ...next, previous };
  }, undefined) as OperatorFunction<LoadState<T>, LoadState<T>>;
}
