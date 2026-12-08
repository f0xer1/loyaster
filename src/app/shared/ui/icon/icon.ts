import { Component, computed, input } from '@angular/core';
import { type IconName, ICONS } from '../icons';

/** Decorative: give the surrounding control an accessible name. */
@Component({
  selector: 'ui-icon',
  host: { 'aria-hidden': 'true', class: 'inline-flex shrink-0' },
  templateUrl: './icon.html',
})
export class Icon {
  readonly name = input.required<IconName>();
  readonly size = input(16);
  readonly strokeWidth = input(2);

  protected readonly shapes = computed(() => ICONS[this.name()]);
}
