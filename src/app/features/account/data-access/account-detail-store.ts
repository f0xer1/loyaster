import { computed, inject, Injectable, signal } from '@angular/core';
import { toObservable, toSignal } from '@angular/core/rxjs-interop';
import { ToastService } from '@core/toast/toast-service';
import { isApiError } from '@shared/models/api-error';
import { dataOf, type LoadState } from '@shared/models/load-state';
import { type Message } from '@shared/models/message';
import { type Recommendation, type WinnabilityReport } from '@shared/models/winnability';
import { toLoadState } from '@shared/utils/to-load-state';
import { filter, type Observable, switchMap } from 'rxjs';
import { AccountApi } from './account-api';

/** The reply being written. Only one is open at a time, like in a mail client. */
export interface ReplyDraft {
  readonly messageId: number;
  readonly status: 'editing' | 'sending' | 'error';
  readonly error?: string;
}

/**
 * Side blocks of the account page. Each block has its own pipeline, so a failure in
 * one of them shows an error there and leaves the others working.
 */
@Injectable()
export class AccountDetailStore {
  readonly #api = inject(AccountApi);
  readonly #toasts = inject(ToastService);
  readonly #accountId = signal<number | null>(null);
  readonly #applied = signal<ReadonlySet<number>>(new Set());
  /** Messages the server returned after a reply; they replace the loaded copies. */
  readonly #replied = signal<ReadonlyMap<number, Message>>(new Map());
  readonly #reply = signal<ReplyDraft | null>(null);
  readonly reply = this.#reply.asReadonly();

  readonly winnability = this.#perAccount<WinnabilityReport>((id) => this.#api.winnability(id));
  readonly #messages = this.#perAccount<Message[]>((id) => this.#api.messages(id));
  readonly #recommendations = this.#perAccount<Recommendation[]>((id) =>
    this.#api.recommendations(id),
  );

  /** Server data with optimistic "applied" flags on top. */
  readonly recommendations = computed<LoadState<readonly Recommendation[]>>(() => {
    const state = this.#recommendations();
    if (state.status !== 'success') return state;
    const applied = this.#applied();
    return {
      status: 'success',
      data: state.data.map((item) => (applied.has(item.id) ? { ...item, applied: true } : item)),
    };
  });

  readonly messages = computed<LoadState<readonly Message[]>>(() => {
    const state = this.#messages();
    if (state.status !== 'success') return state;
    const replied = this.#replied();
    return {
      status: 'success',
      data: state.data.map((message) => replied.get(message.id) ?? message),
    };
  });

  readonly newMessages = computed(
    () => (dataOf(this.messages()) ?? []).filter((message) => message.state === 'new').length,
  );

  setAccount(id: number): void {
    this.#accountId.set(id);
    this.#reply.set(null);
  }

  startReply(messageId: number): void {
    if (this.#reply()?.status === 'sending') return;
    this.#reply.set({ messageId, status: 'editing' });
  }

  cancelReply(): void {
    if (this.#reply()?.status !== 'sending') this.#reply.set(null);
  }

  /**
   * Not optimistic: the form stays open with the text until the server answers, so a
   * failure costs nothing to retry.
   */
  sendReply(message: Message, body: string): void {
    this.#reply.set({ messageId: message.id, status: 'sending' });
    this.#api.reply(message.id, body).subscribe({
      next: (updated) => {
        this.#replied.update((messages) => new Map(messages).set(updated.id, updated));
        this.#reply.set(null);
        this.#toasts.success(`Reply sent to ${message.sender}.`);
      },
      error: (error: unknown) => {
        this.#reply.set({
          messageId: message.id,
          status: 'error',
          error: isApiError(error) ? error.message : 'The reply could not be sent.',
        });
      },
    });
  }

  applyRecommendation(recommendation: Recommendation): void {
    this.#setApplied(recommendation.id, true);
    this.#api.applyRecommendation(recommendation.id).subscribe({
      next: () => {
        this.#toasts.success(`Recommendation applied: ${recommendation.title}`);
      },
      error: () => {
        this.#setApplied(recommendation.id, false);
        this.#toasts.error('Could not apply the recommendation. Please try again.');
      },
    });
  }

  /** Reloads when the account changes; switchMap drops the answer for the previous one. */
  #perAccount<T>(load: (accountId: number) => Observable<T>) {
    const loading: LoadState<T> = { status: 'loading' };
    return toSignal(
      toObservable(this.#accountId).pipe(
        filter((id): id is number => id !== null),
        switchMap((id) => load(id).pipe(toLoadState())),
      ),
      { initialValue: loading },
    );
  }

  #setApplied(id: number, applied: boolean): void {
    this.#applied.update((ids) => {
      const next = new Set(ids);
      if (applied) next.add(id);
      else next.delete(id);
      return next;
    });
  }
}
