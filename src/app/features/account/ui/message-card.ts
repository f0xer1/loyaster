import { DatePipe } from '@angular/common';
import { Component, computed, type ElementRef, input, output, viewChild } from '@angular/core';
import { type Message, type MessageState } from '@shared/models/message';
import { FileSizePipe } from '@shared/pipes/file-size-pipe';
import { Badge, type BadgeTone, Button, Icon } from '@shared/ui';
import { type ReplyDraft } from '../data-access/account-detail-store';
import { ReplyForm } from './reply-form';

const STATE_BADGE: Record<MessageState, { label: string; tone: BadgeTone } | null> = {
  new: { label: 'New', tone: 'strong' },
  responded: { label: 'Responded', tone: 'strong' },
  read: null,
};

@Component({
  selector: 'app-message-card',
  imports: [DatePipe, FileSizePipe, Badge, Button, Icon, ReplyForm],
  template: `
    @let item = message();
    <article
      class="grid gap-2 rounded-lg bg-surface-raised p-4"
      [class.border-2]="item.state === 'new'"
      [class.border-primary]="item.state === 'new'"
    >
      <h3 class="flex flex-wrap items-center gap-2 text-base font-normal">
        @if (badge(); as state) {
          <ui-badge [tone]="state.tone">{{ state.label }}</ui-badge>
        }
        {{ item.subject }}
      </h3>
      <p class="text-fg-muted">{{ item.sender }} // {{ item.sentAt | date: 'MMM d' }}</p>
      <p [class]="compact() ? 'line-clamp-1' : 'line-clamp-3'">{{ item.body }}</p>

      @if (item.attachments.length) {
        <ul
          class="flex flex-wrap gap-2"
          [attr.aria-label]="item.attachments.length + ' attachments'"
        >
          @for (file of item.attachments; track file.name) {
            <li>
              <ui-badge tone="success">
                <ui-icon name="paperclip" [size]="12" />
                {{ file.name }}
                <span class="font-normal opacity-80">{{ file.size | fileSize }}</span>
              </ui-badge>
            </li>
          }
        </ul>
      }

      @if (item.replies.length) {
        <ol class="grid gap-2 border-l-2 border-line pl-3" aria-label="Replies">
          @for (reply of item.replies; track reply.id) {
            <li>
              <p class="text-xs text-fg-muted">
                {{ reply.author }} // {{ reply.sentAt | date: 'MMM d' }}
              </p>
              <p class="whitespace-pre-line">{{ reply.body }}</p>
            </li>
          }
        </ol>
      }

      @if (canReply() && item.state !== 'responded') {
        <button
          #replyButton
          type="button"
          uiButton
          [variant]="draft() ? 'outline' : 'primary'"
          class="justify-self-start"
          [attr.aria-label]="'Reply to ' + item.sender"
          [attr.aria-expanded]="!!draft()"
          [attr.aria-controls]="draft() ? 'reply-' + item.id : null"
          [disabled]="draft()?.status === 'sending'"
          (click)="draft() ? cancel() : replyStart.emit()"
        >
          Reply
        </button>
      }
      @if (draft(); as current) {
        <app-reply-form
          [fieldId]="'reply-' + item.id"
          [recipient]="item.sender"
          [sending]="current.status === 'sending'"
          [failure]="current.error ?? null"
          (send)="replySend.emit($event)"
          (cancelled)="cancel()"
        />
      }
    </article>
  `,
})
export class MessageCard {
  readonly message = input.required<Message>();
  readonly compact = input(false);
  readonly canReply = input(false);
  /** The open reply, when it belongs to this message. */
  readonly draft = input<ReplyDraft | null>(null);
  readonly replyStart = output();
  readonly replySend = output<string>();
  readonly replyCancel = output();

  protected readonly badge = computed(() => STATE_BADGE[this.message().state]);
  private readonly replyButton = viewChild<ElementRef<HTMLButtonElement>>('replyButton');

  /** Closing the form puts focus back on the Reply button that opened it. */
  protected cancel(): void {
    this.replyCancel.emit();
    this.replyButton()?.nativeElement.focus();
  }
}
