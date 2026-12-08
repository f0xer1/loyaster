import { Component, computed, input, output } from '@angular/core';
import { Icon } from './icon';

export type SortDirection = 'ascending' | 'descending' | 'none';

/**
 * Button inside a sortable <th>. The header cell itself carries aria-sort; the button
 * name says the current state, e.g. "Premium, sorted descending".
 */
@Component({
  selector: 'ui-sort-button',
  imports: [Icon],
  template: `
    <button
      type="button"
      class="-mx-1 inline-flex items-center gap-1 rounded-sm px-1 uppercase hover:text-fg"
      [class.text-link]="direction() !== 'none'"
      [attr.aria-label]="ariaLabel()"
      (click)="sortToggle.emit()"
    >
      <ng-content />
      <ui-icon [name]="icon()" [size]="12" />
    </button>
  `,
})
export class SortButton {
  readonly direction = input<SortDirection>('none');
  readonly label = input.required<string>();
  readonly sortToggle = output();

  protected readonly icon = computed(() => {
    switch (this.direction()) {
      case 'ascending':
        return 'arrow-up';
      case 'descending':
        return 'arrow-down';
      case 'none':
        return 'arrow-up-down';
    }
  });
  protected readonly ariaLabel = computed(() =>
    this.direction() === 'none'
      ? `${this.label()}, sortable`
      : `${this.label()}, sorted ${this.direction()}`,
  );
}
