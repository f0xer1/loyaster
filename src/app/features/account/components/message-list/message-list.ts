import { Component, computed, input, output } from '@angular/core';
import { outputFromObservable } from '@angular/core/rxjs-interop';
import { dataOf, type LoadState } from '@shared/models/load-state';
import { type Message } from '@shared/models/message';
import { ChoiceMenu, EmptyState, ErrorState, SearchField } from '@shared/ui';
import { debounceTime, map, Subject } from 'rxjs';
import { MessageListSkeleton } from '../message-list-skeleton/message-list-skeleton';
import { type ReplyDraft } from '@features/account/store/account-detail-store';
import { MessageCard } from '../message-card/message-card';
import {
  filterMessages,
  groupMessages,
  isMessageFilter,
  MESSAGE_FILTERS,
  MESSAGE_GROUP_PARAM,
  MESSAGE_GROUPINGS,
  type MessageFilterValue,
  type MessageGroupBy,
} from '@features/account/utils/message-groups';

@Component({
  selector: 'app-message-list',
  imports: [ChoiceMenu, EmptyState, ErrorState, SearchField, MessageCard, MessageListSkeleton],
  templateUrl: './message-list.html',
})
export class MessageList {
  readonly state = input.required<LoadState<readonly Message[]>>();
  readonly canReply = input(false);
  readonly draft = input<ReplyDraft | null>(null);
  readonly term = input('');
  readonly filters = input<readonly MessageFilterValue[]>([]);
  readonly groupBy = input<MessageGroupBy>('state');
  readonly filtersChange = output<readonly MessageFilterValue[]>();
  readonly groupByChange = output<MessageGroupBy>();
  readonly replyStart = output<Message>();
  readonly replySend = output<{ message: Message; body: string }>();
  readonly replyCancel = output();

  protected readonly filterGroups = MESSAGE_FILTERS;
  protected readonly groupings = MESSAGE_GROUPINGS;
  protected readonly typed$ = new Subject<string>();

  readonly termChange = outputFromObservable(
    this.typed$.pipe(
      map((value) => value.trim()),
      debounceTime(300),
    ),
  );

  protected readonly groups = computed(() => {
    const all = dataOf(this.state());
    if (!all) return undefined;
    return groupMessages(filterMessages(all, this.term(), this.filters()), this.groupBy());
  });
  protected readonly narrowed = computed(() => this.term() !== '' || this.filters().length > 0);

  protected setFilters(values: readonly string[]): void {
    this.filtersChange.emit(values.filter(isMessageFilter));
  }

  protected setGroupBy([value]: readonly string[]): void {
    this.groupByChange.emit(MESSAGE_GROUP_PARAM.parse(value));
  }
}
