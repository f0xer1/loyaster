import { Component, input } from '@angular/core';
import { Icon } from './icon';
import { type IconName } from './icons';

@Component({
  selector: 'ui-empty-state',
  imports: [Icon],
  host: { class: 'flex flex-col items-center gap-2 px-4 py-8 text-center' },
  template: `
    <ui-icon [name]="icon()" [size]="24" class="text-fg-muted" />
    <p class="font-semibold">{{ title() }}</p>
    @if (message(); as text) {
      <p class="max-w-sm text-fg-muted">{{ text }}</p>
    }
    <ng-content />
  `,
})
export class EmptyState {
  readonly title = input.required<string>();
  readonly message = input<string>();
  readonly icon = input<IconName>('search');
}
