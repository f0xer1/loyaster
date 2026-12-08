import { Component, computed, input } from '@angular/core';
import { Skeleton } from './skeleton';

/** Same row heights as the data tables (header 2 rem, rows 3 rem), so loading does not shift. */
@Component({
  selector: 'ui-table-skeleton',
  host: { class: 'block' },
  imports: [Skeleton],
  template: `
    <ui-skeleton>
      <div class="h-8 border-b border-line"></div>
      @for (row of rowList(); track row) {
        <div class="flex h-12 items-center gap-6 border-b border-line px-3 last:border-b-0">
          <span class="ghost h-3 w-1/4"></span>
          <span class="ghost h-3 flex-1"></span>
          <span class="ghost h-3 w-1/6"></span>
        </div>
      }
    </ui-skeleton>
  `,
})
export class TableSkeleton {
  readonly rows = input(5);

  protected readonly rowList = computed(() => Array.from({ length: this.rows() }, (_, i) => i));
}
