import { Component, input, output } from '@angular/core';
import { Icon } from '../icon/icon';

@Component({
  selector: 'ui-search-field',
  imports: [Icon],
  templateUrl: './search-field.html',
})
export class SearchField {
  readonly label = input.required<string>();
  readonly value = input('');
  readonly valueChange = output<string>();

  protected onInput(event: Event): void {
    this.valueChange.emit((event.target as HTMLInputElement).value);
  }
}
