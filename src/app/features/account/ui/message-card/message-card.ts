import { DatePipe } from '@angular/common';
import { Component, computed, type ElementRef, input, output, viewChild } from '@angular/core';
import { type Message, type MessageState } from '@shared/models/message';
import { FileSizePipe } from '@shared/pipes/file-size-pipe';
import { Badge, type BadgeTone, Button, Icon } from '@shared/ui';
import { type ReplyDraft } from '@features/account/data-access/account-detail-store';
import { ReplyForm } from '../reply-form/reply-form';

const STATE_BADGE: Record<MessageState, { label: string; tone: BadgeTone } | null> = {
  new: { label: 'New', tone: 'strong' },
  responded: { label: 'Responded', tone: 'strong' },
  read: null,
};

@Component({
  selector: 'app-message-card',
  imports: [DatePipe, FileSizePipe, Badge, Button, Icon, ReplyForm],
  templateUrl: './message-card.html',
})
export class MessageCard {
  readonly message = input.required<Message>();
  readonly compact = input(false);
  readonly canReply = input(false);
  readonly draft = input<ReplyDraft | null>(null);
  readonly replyStart = output();
  readonly replySend = output<string>();
  readonly replyCancel = output();

  protected readonly badge = computed(() => STATE_BADGE[this.message().state]);
  private readonly replyButton = viewChild<ElementRef<HTMLButtonElement>>('replyButton');

  // Return focus to the Reply button that opened the form.
  protected cancel(): void {
    this.replyCancel.emit();
    this.replyButton()?.nativeElement.focus();
  }
}
