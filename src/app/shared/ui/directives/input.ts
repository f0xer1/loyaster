import { Directive } from '@angular/core';

@Directive({
  selector: 'input[uiInput], select[uiInput], textarea[uiInput]',
  host: {
    class:
      'h-9 w-full rounded-sm border border-line bg-surface-input px-3 text-sm text-fg placeholder:text-fg-muted disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-danger-fg',
  },
})
export class InputDirective {}
