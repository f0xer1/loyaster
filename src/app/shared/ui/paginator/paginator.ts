import { Component, input, output } from '@angular/core';
import { Button } from '../directives/button';
import { Icon } from '../icon/icon';

@Component({
  selector: 'ui-paginator',
  imports: [Button, Icon],
  host: { class: 'flex flex-wrap items-center justify-end gap-3 text-fg-muted' },
  templateUrl: './paginator.html',
})
export class Paginator {
  readonly label = input.required<string>();
  readonly page = input.required<number>();
  readonly pageCount = input.required<number>();
  readonly range = input.required<string>();
  readonly size = input(10);
  readonly sizes = input<readonly number[]>([]);
  readonly pageChange = output<number>();
  readonly sizeChange = output<number>();

  protected onSize(event: Event): void {
    this.sizeChange.emit(Number((event.target as HTMLSelectElement).value));
  }
}
