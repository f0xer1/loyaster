import { Component, computed, input } from '@angular/core';

/**
 * Screen readers hear "Loading…" once, not the shapes. Project `ghost` shapes sized like the
 * loaded content to avoid layout shift; without content it draws plain rows.
 */
@Component({
  selector: 'ui-skeleton',
  host: { 'aria-busy': 'true', class: 'block' },
  templateUrl: './skeleton.html',
})
export class Skeleton {
  readonly rows = input(3);
  readonly size = input<'line' | 'row' | 'block'>('row');

  protected readonly rowList = computed(() => Array.from({ length: this.rows() }, (_, i) => i));
  protected readonly height = computed(() => {
    switch (this.size()) {
      case 'line':
        return 'h-3';
      case 'row':
        return 'h-8';
      case 'block':
        return 'h-24';
    }
  });
}
