import { Component, computed, input } from '@angular/core';

/** Loading placeholder. Screen readers hear "Loading…" once, not the shapes. */
@Component({
  selector: 'ui-skeleton',
  host: { 'aria-busy': 'true', class: 'block' },
  template: `
    <span class="sr-only" role="status">Loading…</span>
    <div aria-hidden="true" class="grid gap-3">
      @for (row of rowList(); track row) {
        <div
          class="animate-pulse rounded-sm bg-surface-raised"
          [class]="height()"
          [style.width.%]="row % 3 === 2 ? 70 : 100"
        ></div>
      }
    </div>
  `,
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
