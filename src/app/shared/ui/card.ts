import { Component, computed, input } from '@angular/core';

export type CardTone = 'default' | 'raised' | 'attention' | 'highlight';

const TONES: Record<CardTone, string> = {
  default: 'border border-line bg-surface',
  raised: 'bg-surface-raised',
  attention: 'border border-warning bg-surface',
  highlight: 'border-2 border-primary bg-surface',
};

/**
 * Section container. With a heading it renders a labelled <section>; actions go into
 * the [cardActions] slot next to the heading.
 */
@Component({
  selector: 'ui-card',
  host: {
    '[class]': 'classes()',
    '[attr.role]': "heading() ? 'region' : null",
    '[attr.aria-labelledby]': 'heading() ? headingId : null',
  },
  template: `
    @if (heading(); as text) {
      <div class="mb-4 flex flex-wrap items-center gap-x-4 gap-y-2">
        @switch (level()) {
          @case (2) {
            <h2 [id]="headingId" class="text-lg font-semibold">{{ text }}</h2>
          }
          @case (3) {
            <h3 [id]="headingId" class="text-base font-semibold">{{ text }}</h3>
          }
        }
        <ng-content select="[cardActions]" />
      </div>
    }
    <ng-content />
  `,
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
