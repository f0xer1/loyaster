import { Component, Directive, input } from '@angular/core';

@Directive({
  selector: 'input[uiInput], select[uiInput], textarea[uiInput]',
  host: {
    class:
      'h-9 w-full rounded-sm border border-line bg-surface-input px-3 text-sm text-fg placeholder:text-fg-muted disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-danger-fg',
  },
})
export class InputDirective {}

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
