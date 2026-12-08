import { Component, input } from '@angular/core';
import { Icon } from '../icon/icon';
import { type IconName } from '../icon/icons';

@Component({
  selector: 'ui-empty-state',
  imports: [Icon],
  host: { class: 'flex flex-col items-center gap-2 px-4 py-8 text-center' },
  templateUrl: './empty-state.html',
})
export class EmptyState {
  readonly title = input.required<string>();
  readonly message = input<string>();
  readonly icon = input<IconName>('search');
}
