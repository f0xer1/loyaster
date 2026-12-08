import { Component, computed, input, output, signal } from '@angular/core';
import { dataOf, type LoadState } from '@shared/models/load-state';
import { type Message } from '@shared/models/message';
import { EmptyState, ErrorState, Icon, Skeleton } from '@shared/ui';
import { type ReplyDraft } from '../data-access/account-detail-store';
import { MessageCard } from './message-card';

/** New messages first and in full; the rest compact. Search filters on the client. */
@Component({
  selector: 'app-message-list',
  imports: [EmptyState, ErrorState, Icon, Skeleton, MessageCard],
  templateUrl: './message-list.html',
})
export class MessageList {
  readonly state = input.required<LoadState<readonly Message[]>>();
  readonly canReply = input(false);
  readonly draft = input<ReplyDraft | null>(null);
  readonly replyStart = output<Message>();
  readonly replySend = output<{ message: Message; body: string }>();
  readonly replyCancel = output();

  protected readonly term = signal('');

  readonly #messages = computed(() => {
    const term = this.term().trim().toLowerCase();
    const all = dataOf(this.state());
    if (!all || !term) return all;
    return all.filter((message) =>
      [message.subject, message.sender, message.body].some((text) =>
        text.toLowerCase().includes(term),
      ),
    );
  });
  protected readonly loaded = computed(() => this.#messages() !== undefined);
  protected readonly fresh = computed(() =>
    (this.#messages() ?? []).filter((message) => message.state === 'new'),
  );
  protected readonly older = computed(() =>
    (this.#messages() ?? []).filter((message) => message.state !== 'new'),
  );

  protected onSearch(event: Event): void {
    this.term.set((event.target as HTMLInputElement).value);
  }
}
