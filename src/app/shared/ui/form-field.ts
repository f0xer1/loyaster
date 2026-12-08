import { Component, Directive, input } from '@angular/core';

/** Native input, select or textarea in the app's style. Validity comes from aria-invalid. */
@Directive({
  selector: 'input[uiInput], select[uiInput], textarea[uiInput]',
  host: {
    class:
      'h-9 w-full rounded-sm border border-line bg-surface-input px-3 text-sm text-fg placeholder:text-fg-muted disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-danger-fg',
  },
})
export class InputDirective {}

/**
 * Label, control and message. The control is projected; give it `id` = fieldId and
 * `aria-describedby` = fieldId + '-message' so the message is read with the field.
 */
@Component({
  selector: 'ui-form-field',
  host: { class: 'grid content-start gap-1.5' },
  template: `
    <label [attr.for]="fieldId()" class="text-xs font-medium text-fg-secondary">
      {{ label() }}
      @if (required()) {
        <span aria-hidden="true" class="text-danger-fg">*</span>
      }
    </label>
    <ng-content />
    <p [id]="fieldId() + '-message'" class="min-h-4 text-xs" aria-live="polite">
      @if (error(); as message) {
        <span class="text-danger-fg">{{ message }}</span>
      } @else if (hint(); as text) {
        <span class="text-fg-muted">{{ text }}</span>
      }
    </p>
  `,
})
export class FormField {
  readonly label = input.required<string>();
  readonly fieldId = input.required<string>();
  readonly error = input<string | null>(null);
  readonly hint = input<string | null>(null);
  readonly required = input(false);
}
