import { inject, type Signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, Router } from '@angular/router';
import { type QueryCodec } from '@shared/utils/query-codec';
import { distinctUntilChanged, map } from 'rxjs';

export interface QueryState<T> {
  readonly value: Signal<T>;
  set(value: T, options?: { replaceUrl?: boolean }): void;
}

/**
 * One query param as a signal. Writing only navigates and reading only follows
 * the URL, so the URL stays the single source of truth. Call in an injection context.
 */
export function queryState<T>(name: string, codec: QueryCodec<T>): QueryState<T> {
  const router = inject(Router);
  const value = toSignal(
    inject(ActivatedRoute).queryParamMap.pipe(
      map((params) => params.get(name)),
      distinctUntilChanged(),
      map((raw) => codec.parse(raw)),
    ),
    { requireSync: true },
  );
  return {
    value,
    set(next, options = {}) {
      void router.navigate([], {
        queryParams: { [name]: codec.format(next) },
        queryParamsHandling: 'merge',
        replaceUrl: options.replaceUrl ?? false,
        // Same page: keep the scroll position while the list changes.
        scroll: 'manual',
      });
    },
  };
}
