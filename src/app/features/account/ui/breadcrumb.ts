import { Component, input } from '@angular/core';
import { type Params, RouterLink } from '@angular/router';

export interface Crumb {
  readonly label: string;
  /** Missing for the current page. */
  readonly link?: string;
  readonly queryParams?: Params;
  readonly fragment?: string;
}

@Component({
  selector: 'app-breadcrumb',
  imports: [RouterLink],
  template: `
    <nav aria-label="Breadcrumb">
      <ol class="flex flex-wrap items-center gap-2">
        @for (crumb of crumbs(); track crumb.label; let last = $last) {
          <li class="flex items-center gap-2">
            @if (crumb.link; as link) {
              <a
                [routerLink]="link"
                [queryParams]="crumb.queryParams"
                [fragment]="crumb.fragment"
                class="text-fg hover:text-link"
                >{{ crumb.label }}</a
              >
            } @else {
              <span aria-current="page" class="text-link">{{ crumb.label }}</span>
            }
            @if (!last) {
              <span aria-hidden="true" class="text-fg-muted">//</span>
            }
          </li>
        }
      </ol>
    </nav>
  `,
})
export class Breadcrumb {
  readonly crumbs = input.required<readonly Crumb[]>();
}
