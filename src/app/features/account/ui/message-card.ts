import { DatePipe } from '@angular/common';
import { Component, computed, input, output } from '@angular/core';
import { type Message, type MessageState } from '@shared/models/message';
import { Badge, type BadgeTone, Button, Icon } from '@shared/ui';

const STATE_BADGE: Record<MessageState, { label: string; tone: BadgeTone } | null> = {
  new: { label: 'New', tone: 'strong' },
  responded: { label: 'Responded', tone: 'strong' },
  read: null,
};

@Component({
  selector: 'app-message-card',
  imports: [DatePipe, Badge, Button, Icon],
  template: `
    <article
      class="grid gap-2 rounded-lg bg-surface-raised p-4"
      [class.border-2]="message().state === 'new'"
      [class.border-primary]="message().state === 'new'"
    >
      <h3 class="flex flex-wrap items-center gap-2 text-base font-normal">
        @if (badge(); as state) {
          <ui-badge [tone]="state.tone">{{ state.label }}</ui-badge>
        }
        {{ message().subject }}
      </h3>
      <p class="text-fg-muted">{{ message().sender }} // {{ message().sentAt | date: 'MMM d' }}</p>
      <p [class]="compact() ? 'line-clamp-1' : 'line-clamp-3'">{{ message().body }}</p>
      @if (message().attachments) {
        <p>
          <ui-badge tone="success">
            <ui-icon name="paperclip" [size]="12" />
            {{ message().attachments }} attachments
          </ui-badge>
        </p>
      }
      @if (message().state !== 'responded') {
        <button
          type="button"
          uiButton
          class="justify-self-start"
          [attr.aria-label]="'Reply to ' + message().sender"
          (click)="reply.emit()"
        >
          Reply
        </button>
      }
    </article>
  `,
})
export class MessageCard {
  readonly message = input.required<Message>();
  readonly compact = input(false);
  readonly reply = output();

  protected readonly badge = computed(() => STATE_BADGE[this.message().state]);
}
