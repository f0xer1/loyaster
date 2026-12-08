import { computed, effect, inject, Injectable } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, Router } from '@angular/router';
import { type AccountRow } from '@shared/models/account';
import { dataOf, type LoadState } from '@shared/models/load-state';
import { type Page } from '@shared/models/page';
import { keepPrevious, toLoadState } from '@shared/utils/to-load-state';
import { distinctUntilChanged, map, merge, Subject, switchMap } from 'rxjs';
import { AccountsApi } from './accounts-api';
import {
  type AccountGroupKey,
  type AccountsQuery,
  applyPatch,
  type AccountSortKey,
  isSameQuery,
  nextSort,
  parseAccountsGroup,
  parseAccountsQuery,
  type SortOrder,
  toQueryParams,
} from './accounts-query';

/**
 * "My accounts" on the dashboard. The URL is the source of truth: this store reads the
 * query from it and writes changes back through the router, never into its own state.
 */
const LOADING: LoadState<Page<AccountRow>> = { status: 'loading' };

@Injectable()
export class AccountsStore {
  readonly #api = inject(AccountsApi);
  readonly #router = inject(Router);
  readonly #reload$ = new Subject<void>();

  readonly #params$ = inject(ActivatedRoute).queryParamMap;
  readonly #query$ = this.#params$.pipe(map(parseAccountsQuery), distinctUntilChanged(isSameQuery));

  readonly query = toSignal(this.#query$, { requireSync: true });
  readonly groupBy = toSignal(this.#params$.pipe(map(parseAccountsGroup)), { requireSync: true });

  readonly state = toSignal(
    merge(this.#query$, this.#reload$.pipe(map(() => this.query()))).pipe(
      // A new query cancels the request still in flight: the last query wins.
      switchMap((query) => this.#api.list(query).pipe(toLoadState())),
      keepPrevious(),
    ),
    { initialValue: LOADING },
  );

  readonly rows = computed(() => dataOf(this.state())?.items ?? []);
  readonly total = computed(() => dataOf(this.state())?.total ?? 0);
  readonly pageCount = computed(() => Math.max(1, Math.ceil(this.total() / this.query().size)));
  readonly filters = computed<Pick<AccountsQuery, 'status' | 'appetite'>>(() => ({
    status: this.query().status,
    appetite: this.query().appetite,
  }));
  readonly activeFilterCount = computed(
    () => this.query().status.length + this.query().appetite.length,
  );
  constructor() {
    // A page past the end (an old link, or fewer results than before) moves to the last
    // page and drops invalid parameters, instead of showing "No accounts match".
    effect(() => {
      const page = dataOf(this.state());
      if (page && !page.items.length && page.total > 0 && this.query().page > 1) {
        this.patchQuery({ page: this.pageCount() }, { replaceUrl: true });
      }
    });
  }

  /** "11–20 of 26" */
  readonly rangeLabel = computed(() => {
    const { page, size } = this.query();
    const total = this.total();
    const from = (page - 1) * size + 1;
    // An empty result, or a page past the end while it moves to the last one.
    if (from > total) return `0 of ${total}`;
    return `${from}–${Math.min(page * size, total)} of ${total}`;
  });

  /** Search typing replaces the history entry; other changes add one, so Back undoes them. */
  patchQuery(patch: Partial<AccountsQuery>, options: { replaceUrl?: boolean } = {}): void {
    void this.#router.navigate([], {
      queryParams: toQueryParams(applyPatch(this.query(), patch)),
      queryParamsHandling: 'merge',
      replaceUrl: options.replaceUrl ?? false,
      // Same page: keep the scroll position while the table changes.
      scroll: 'manual',
    });
  }

  /** Ascending, then descending, then back to the default order. */
  sortBy(key: AccountSortKey): void {
    this.patchQuery(nextSort(this.query(), key));
  }

  /** From the Sort menu: a field and an order, or null for the default order. */
  setSort(sort: AccountSortKey | null, order: SortOrder): void {
    this.patchQuery({ sort, order: sort ? order : 'asc' });
  }

  setGroup(group: AccountGroupKey | null): void {
    void this.#router.navigate([], {
      queryParams: { group },
      queryParamsHandling: 'merge',
      scroll: 'manual',
    });
  }

  resetFilters(): void {
    this.patchQuery({ q: '', status: [], appetite: [] });
  }

  reload(): void {
    this.#reload$.next();
  }
}
