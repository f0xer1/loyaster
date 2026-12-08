import { Component, computed, input } from '@angular/core';
import { Skeleton } from '../skeleton/skeleton';

/** Same row heights as the data tables (header 2 rem, rows 3 rem), so loading does not shift. */
@Component({
  selector: 'ui-table-skeleton',
  host: { class: 'block' },
  imports: [Skeleton],
  templateUrl: './table-skeleton.html',
})
export class TableSkeleton {
  readonly rows = input(5);

  protected readonly rowList = computed(() => Array.from({ length: this.rows() }, (_, i) => i));
}
