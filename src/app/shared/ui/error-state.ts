import { Component, input, output } from '@angular/core';
import { type ApiError } from '@shared/models/api-error';
import { Button } from './button';
import { Icon } from './icon';

/** Inline failure of one block, with a retry. Other blocks on the page keep working. */
@Component({
  selector: 'ui-error-state',
  imports: [Icon, Button],
  host: { class: 'flex flex-col items-center gap-3 px-4 py-8 text-center' },
  template: `
    <ui-icon name="alert" [size]="24" class="text-danger-fg" />
    <p>{{ error().message }}</p>
    <button type="button" uiButton variant="outline" size="sm" (click)="retry.emit()">
      <ui-icon name="retry" [size]="14" />
      Try again
    </button>
  `,
})
export class ErrorState {
  readonly error = input.required<ApiError>();
  readonly retry = output();
}
