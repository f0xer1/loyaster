import { Component, input, output } from '@angular/core';
import { Button } from './button';
import { Icon } from './icon';

@Component({
  selector: 'ui-paginator',
  imports: [Button, Icon],
  host: { class: 'flex flex-wrap items-center justify-end gap-3 text-fg-muted' },
  template: `
    <nav [attr.aria-label]="label()" class="flex flex-wrap items-center gap-3">
      @if (sizes().length > 1) {
        <label class="flex items-center gap-2">
          Rows
          <select
            class="h-7 rounded-sm border border-line bg-surface-input px-2 text-fg"
            [value]="size()"
            (change)="onSize($event)"
          >
            @for (option of sizes(); track option) {
              <option [value]="option" [selected]="option === size()">{{ option }}</option>
            }
          </select>
        </label>
      }
      <span aria-live="polite" class="tabular">{{ range() }}</span>
      <button
        type="button"
        uiButton
        variant="outline"
        size="sm"
        [disabled]="page() <= 1"
        (click)="pageChange.emit(page() - 1)"
      >
        <ui-icon name="chevron-left" [size]="14" />
        Previous<span class="sr-only"> page</span>
      </button>
      <button
        type="button"
        uiButton
        variant="outline"
        size="sm"
        [disabled]="page() >= pageCount()"
        (click)="pageChange.emit(page() + 1)"
      >
        Next<span class="sr-only"> page</span>
        <ui-icon name="chevron-right" [size]="14" />
      </button>
    </nav>
  `,
})
export class Paginator {
  readonly label = input.required<string>();
  readonly page = input.required<number>();
  readonly pageCount = input.required<number>();
  /** e.g. "11–20 of 26" */
  readonly range = input.required<string>();
  readonly size = input(10);
  readonly sizes = input<readonly number[]>([]);
  readonly pageChange = output<number>();
  readonly sizeChange = output<number>();

  protected onSize(event: Event): void {
    this.sizeChange.emit(Number((event.target as HTMLSelectElement).value));
  }
}
