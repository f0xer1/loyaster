import { Component, input, output } from '@angular/core';
import { type AttentionItem } from '@shared/models/account';
import { Card, Icon } from '@shared/ui';

@Component({
  selector: 'app-attention-card',
  imports: [Card, Icon],
  templateUrl: './attention-card.html',
})
export class AttentionCard {
  readonly items = input.required<readonly AttentionItem[]>();
  readonly itemAction = output<AttentionItem>();
}
