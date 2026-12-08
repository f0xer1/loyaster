import { Component, input } from '@angular/core';

/** Give the projected control `id` = fieldId and `aria-describedby` = fieldId + '-message'. */
@Component({
  selector: 'ui-form-field',
  host: { class: 'grid content-start gap-1.5' },
  templateUrl: './form-field.html',
})
export class FormField {
  readonly label = input.required<string>();
  readonly fieldId = input.required<string>();
  readonly error = input<string | null>(null);
  readonly hint = input<string | null>(null);
  readonly required = input(false);
}
