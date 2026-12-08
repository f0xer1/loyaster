import { Component, computed, input, output } from '@angular/core';
import { Icon } from '../icon/icon';

export type SortDirection = 'ascending' | 'descending' | 'none';

/** The <th> carries aria-sort; the button name states the current sort. */
@Component({
  selector: 'ui-sort-button',
  imports: [Icon],
  templateUrl: './sort-button.html',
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
