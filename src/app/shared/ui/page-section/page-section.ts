import { Component, input } from '@angular/core';

@Component({
  selector: 'ui-page-section',
  host: {
    role: 'region',
    '[attr.aria-labelledby]': 'headingId',
    class: 'mt-8 block',
  },
  templateUrl: './page-section.html',
})
export class PageSection {
  readonly heading = input.required<string>();

  protected readonly headingId = `ui-section-${nextId++}`;
}

let nextId = 1;
