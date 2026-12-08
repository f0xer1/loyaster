import { type ApiError } from '@shared/models/api-error';
import { type LoadState } from '@shared/models/load-state';
import { concat, of, Subject, switchMap, throwError, toArray } from 'rxjs';
import { keepPrevious, toLoadState } from './to-load-state';

describe('toLoadState', () => {
  const failure: ApiError = { kind: 'server', status: 500, message: 'Boom' };

  it('emits loading, then success or error, without ending the outer stream', () => {
    const query$ = new Subject<number>();
    const states: LoadState<number>[] = [];
    query$
      .pipe(
        switchMap((n) =>
          (n < 0 ? throwError(() => failure) : of(n * 10)).pipe(toLoadState<number>()),
        ),
      )
      .subscribe((state) => states.push(state));

    query$.next(-1);
    query$.next(2);

    expect(states).toEqual([
      { status: 'loading' },
      { status: 'error', error: failure },
      { status: 'loading' },
      { status: 'success', data: 20 },
    ]);
  });

  it('keeps the last data while the next request loads or fails', () => {
    let result: LoadState<string>[] = [];
    concat(
      of('a').pipe(toLoadState<string>()),
      throwError(() => failure).pipe(toLoadState<string>()),
    )
      .pipe(keepPrevious(), toArray())
      .subscribe((states) => (result = states));

    expect(result).toEqual([
      { status: 'loading' },
      { status: 'success', data: 'a' },
      { status: 'loading', previous: 'a' },
      { status: 'error', error: failure, previous: 'a' },
    ]);
  });
});
