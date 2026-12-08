import { Component, input, output } from '@angular/core';
import { type ApiError } from '@shared/models/api-error';
import { Button } from '../directives/button';
import { Icon } from '../icon/icon';

@Component({
  selector: 'ui-error-state',
  imports: [Icon, Button],
  host: { class: 'flex flex-col items-center gap-3 px-4 py-8 text-center' },
  templateUrl: './error-state.html',
})
export class ErrorState {
  readonly error = input.required<ApiError>();
  readonly retry = output();
}
