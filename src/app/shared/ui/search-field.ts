import { Component, input, output } from '@angular/core';
import { Icon } from './icon';

/** Small rounded search box for card toolbars. Emits every keystroke; callers debounce. */
@Component({
  selector: 'ui-search-field',
  imports: [Icon],
  template: `
    <label class="relative block">
      <span class="sr-only">{{ label() }}</span>
      <ui-icon
        name="search"
        [size]="14"
        class="pointer-events-none absolute top-1/2 left-2.5 -translate-y-1/2 text-fg-muted"
      />
      <input
        type="search"
        placeholder="Search"
        class="h-7 w-56 rounded-full border border-line bg-surface-input pr-3 pl-8 text-xs placeholder:text-fg-muted"
        [value]="value()"
        (input)="onInput($event)"
      />
    </label>
  `,
})
export class SearchField {
  /** Accessible name, e.g. "Search accounts". */
  readonly label = input.required<string>();
  readonly value = input('');
  readonly valueChange = output<string>();

  protected onInput(event: Event): void {
    this.valueChange.emit((event.target as HTMLInputElement).value);
  }
}
