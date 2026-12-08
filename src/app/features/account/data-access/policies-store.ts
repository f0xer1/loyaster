import { computed, DestroyRef, inject, Injectable, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { ToastService } from '@core/toast/toast-service';
import { dataOf, type LoadState } from '@shared/models/load-state';
import { type Policy, type PolicyDraft } from '@shared/models/policy';
import { toLoadState } from '@shared/utils/to-load-state';
import { defer, finalize, type Observable, Subject, switchMap, tap } from 'rxjs';
import { AccountApi } from './account-api';
import { PoliciesApi } from './policies-api';
import { computeExposure, computeTotals, type PolicyRow, toRow } from './policy-math';

/**
 * Policies of one account. Totals, exposure and cards are derived, so an optimistic
 * row changes them at once and a rollback restores them without extra code.
 */
@Injectable()
export class PoliciesStore {
  readonly #api = inject(PoliciesApi);
  readonly #accounts = inject(AccountApi);
  readonly #toasts = inject(ToastService);
  readonly #load$ = new Subject<number>();
  #accountId = 0;
  #tempId = -1;

  readonly #state = signal<LoadState<readonly Policy[]>>({ status: 'loading' });
  readonly #pendingIds = signal<ReadonlySet<number>>(new Set());
  readonly #saving = signal(false);
  readonly #highlightId = signal<number | null>(null);

  readonly state = this.#state.asReadonly();
  readonly saving = this.#saving.asReadonly();
  /** Last saved row, highlighted in the table. */
  readonly highlightId = this.#highlightId.asReadonly();

  readonly #policies = computed(() => dataOf(this.#state()) ?? []);
  readonly rows = computed<PolicyRow[]>(() =>
    this.#policies().map((policy) => toRow(policy, this.#pendingIds().has(policy.id))),
  );
  /** Same status as the policies, with derived rows for the table. */
  readonly rowsState = computed<LoadState<readonly PolicyRow[]>>(() => {
    const state = this.#state();
    switch (state.status) {
      case 'success':
        return { status: 'success', data: this.rows() };
      case 'loading':
        return { status: 'loading' };
      case 'error':
        return { status: 'error', error: state.error };
    }
  });
  readonly totals = computed(() => computeTotals(this.#policies()));
  readonly exposure = computed(() => computeExposure(this.#policies()));

  constructor() {
    this.#load$
      .pipe(
        // Opening another account cancels the request for the previous one.
        switchMap((accountId) => this.#api.list(accountId).pipe(toLoadState())),
        takeUntilDestroyed(inject(DestroyRef)),
      )
      .subscribe((state) => {
        this.#state.set(state);
      });
  }

  load(accountId: number): void {
    this.#accountId = accountId;
    this.#load$.next(accountId);
  }

  reload(): void {
    this.load(this.#accountId);
  }

  policy(id: number): Policy | undefined {
    return this.#policies().find((policy) => policy.id === id);
  }

  /**
   * Applies the change at once, then confirms it with the server. On failure only this
   * change is undone, and the error is rethrown so the form can stay open.
   */
  save(draft: PolicyDraft, id?: number): Observable<Policy> {
    return defer(() => {
      const original = id === undefined ? undefined : this.policy(id);
      const optimistic: Policy = { ...draft, id: original?.id ?? this.#tempId-- };
      this.#put(optimistic, original?.id);
      this.#setPending(optimistic.id, true);
      this.#saving.set(true);

      const request$ = original ? this.#api.update(original.id, draft) : this.#api.create(draft);
      return request$.pipe(
        tap({
          next: (saved) => {
            this.#put(saved, optimistic.id);
            this.#highlightId.set(saved.id);
            this.#accounts.invalidate(saved.accountId);
            this.#toasts.success(`Policy ${saved.policyNo} ${original ? 'updated' : 'added'}.`);
          },
          error: () => {
            if (original) this.#put(original, original.id);
            else this.#remove(optimistic.id);
            this.#toasts.error('Could not save the policy. Your changes were rolled back.');
          },
        }),
        finalize(() => {
          this.#setPending(optimistic.id, false);
          this.#saving.set(false);
        }),
      );
    });
  }

  /** Inserts the policy, or replaces the one with `replaceId`. */
  #put(policy: Policy, replaceId?: number): void {
    this.#updateList((list) =>
      list.some((item) => item.id === replaceId)
        ? list.map((item) => (item.id === replaceId ? policy : item))
        : [...list, policy],
    );
  }

  #remove(id: number): void {
    this.#updateList((list) => list.filter((item) => item.id !== id));
  }

  #updateList(change: (list: readonly Policy[]) => readonly Policy[]): void {
    this.#state.update((state) =>
      state.status === 'success' ? { status: 'success', data: change(state.data) } : state,
    );
  }

  #setPending(id: number, pending: boolean): void {
    this.#pendingIds.update((ids) => {
      const next = new Set(ids);
      if (pending) next.add(id);
      else next.delete(id);
      return next;
    });
  }
}
