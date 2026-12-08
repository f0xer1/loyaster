import { Component, computed, input } from '@angular/core';

export type CardTone = 'default' | 'raised' | 'attention' | 'highlight';

const TONES: Record<CardTone, string> = {
  default: 'border border-line bg-surface',
  raised: 'bg-surface-raised',
  attention: 'border border-warning bg-surface',
  highlight: 'border-2 border-primary bg-surface',
};

@Component({
  selector: 'ui-card',
  host: {
    '[class]': 'classes()',
    '[attr.role]': "heading() ? 'region' : null",
    '[attr.aria-labelledby]': 'heading() ? headingId : null',
  },
  templateUrl: './card.html',
})
export class Card {
  readonly heading = input<string>();
  readonly level = input<2 | 3>(2);
  readonly tone = input<CardTone>('default');
  readonly padding = input<'md' | 'none'>('md');

  protected readonly headingId = `ui-card-${nextId++}`;
  protected readonly classes = computed(
    () => `block min-w-0 rounded-md ${TONES[this.tone()]} ${this.padding() === 'md' ? 'p-5' : ''}`,
  );
}

let nextId = 1;
