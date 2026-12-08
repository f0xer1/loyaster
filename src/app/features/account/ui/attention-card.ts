import { Component, input, output } from '@angular/core';
import { type AttentionItem } from '@shared/models/account';
import { Card, Icon } from '@shared/ui';

@Component({
  selector: 'app-attention-card',
  imports: [Card, Icon],
  template: `
    <ui-card tone="attention">
      <h2 class="mb-4 flex items-center gap-2 text-lg font-bold text-warning">
        <ui-icon name="alert" [size]="18" />
        Needs Attention
      </h2>
      <ul class="grid gap-4 sm:grid-cols-3">
        @for (item of items(); track item.title) {
          <li class="grid content-start gap-1 leading-tight">
            <span class="font-medium">{{ item.title }}</span>
            <span class="text-xs text-fg-muted">{{ item.detail }}</span>
            <button
              type="button"
              class="mt-1 justify-self-start text-link hover:underline"
              (click)="itemAction.emit(item)"
            >
              {{ item.action }} <span aria-hidden="true">→</span>
            </button>
          </li>
        } @empty {
          <li class="text-fg-muted">Nothing needs attention.</li>
        }
      </ul>
    </ui-card>
  `,
})
export class AttentionCard {
  readonly items = input.required<readonly AttentionItem[]>();
  readonly itemAction = output<AttentionItem>();
}
