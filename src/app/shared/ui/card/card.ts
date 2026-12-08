import { Component, computed, input } from '@angular/core';
import { type CardTone } from './card.model';
import { TONES } from './card.constants';
import { uniqueId } from '@shared/utils/unique-id';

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

  protected readonly headingId = uniqueId('ui-card');
  protected readonly classes = computed(
    () => `block min-w-0 rounded-md ${TONES[this.tone()]} ${this.padding() === 'md' ? 'p-5' : ''}`,
  );
}
