import { Component, computed, input, output, signal } from '@angular/core';
import { dataOf, type LoadState } from '@shared/models/load-state';
import { type Message } from '@shared/models/message';
import { ChoiceMenu, EmptyState, ErrorState, SearchField, Skeleton } from '@shared/ui';
import { type ReplyDraft } from '../data-access/account-detail-store';
import { MessageCard } from './message-card';
import {
  filterMessages,
  groupMessages,
  MESSAGE_FILTERS,
  MESSAGE_GROUPINGS,
  type MessageFilterValue,
  type MessageGroupBy,
} from './message-groups';

/**
 * Search, filter and group on the client: the account has a handful of messages. By
 * default new messages come first and in full, the rest compact, as in the mockup.
 */
@Component({
  selector: 'app-message-list',
  imports: [ChoiceMenu, EmptyState, ErrorState, SearchField, Skeleton, MessageCard],
  templateUrl: './message-list.html',
})
export class MessageList {
  readonly state = input.required<LoadState<readonly Message[]>>();
  readonly canReply = input(false);
  readonly draft = input<ReplyDraft | null>(null);
  readonly replyStart = output<Message>();
  readonly replySend = output<{ message: Message; body: string }>();
  readonly replyCancel = output();

  protected readonly filterGroups = MESSAGE_FILTERS;
  protected readonly groupings = MESSAGE_GROUPINGS;

  protected readonly term = signal('');
  protected readonly filters = signal<readonly MessageFilterValue[]>([]);
  protected readonly groupBy = signal<MessageGroupBy>('state');

  /** Undefined until the messages load. */
  protected readonly groups = computed(() => {
    const all = dataOf(this.state());
    if (!all) return undefined;
    return groupMessages(filterMessages(all, this.term(), this.filters()), this.groupBy());
  });
  protected readonly narrowed = computed(
    () => this.term().trim() !== '' || this.filters().length > 0,
  );

  protected setFilters(values: readonly string[]): void {
    this.filters.set(values.filter(isFilterValue));
  }

  protected setGroupBy([value]: readonly string[]): void {
    if (isGroupBy(value)) this.groupBy.set(value);
  }
}

const FILTER_VALUES = new Set<string>(
  MESSAGE_FILTERS.flatMap((group) => group.choices.map((choice) => choice.value)),
);
const GROUP_VALUES = new Set<string>(
  MESSAGE_GROUPINGS.flatMap((group) => group.choices.map((choice) => choice.value)),
);

function isFilterValue(value: string): value is MessageFilterValue {
  return FILTER_VALUES.has(value);
}

function isGroupBy(value: string | undefined): value is MessageGroupBy {
  return value !== undefined && GROUP_VALUES.has(value);
}
