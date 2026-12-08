import { Component, input } from '@angular/core';

/** Titled page section: a <section> labelled by its <h2>, with an optional [sectionActions] slot. */
@Component({
  selector: 'ui-page-section',
  host: {
    role: 'region',
    '[attr.aria-labelledby]': 'headingId',
    class: 'mt-8 block',
  },
  template: `
    <div class="mb-4 flex flex-wrap items-baseline gap-x-4 gap-y-1">
      <h2 [id]="headingId" class="text-xl font-bold">{{ heading() }}</h2>
      <ng-content select="[sectionActions]" />
    </div>
    <ng-content />
  `,
})
export class PageSection {
  readonly heading = input.required<string>();

  protected readonly headingId = `ui-section-${nextId++}`;
}

let nextId = 1;
