import { Component, input } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { Icon } from '@shared/ui/icon';
import { type NavItem } from './nav-items';

@Component({
  selector: 'app-main-nav',
  imports: [RouterLink, RouterLinkActive, Icon],
  template: `
    <nav aria-label="Main" class="-mx-1 overflow-x-auto">
      <ul class="flex gap-1 px-1 py-1">
        @for (item of items(); track item.label) {
          <li>
            @if (item.link; as link) {
              <a
                [routerLink]="link"
                routerLinkActive="bg-primary-soft text-fg border-line"
                ariaCurrentWhenActive="page"
                class="flex h-9 items-center gap-2 rounded-sm border border-transparent px-3 font-medium whitespace-nowrap text-fg-secondary no-underline hover:bg-row-hover hover:text-fg"
              >
                <ui-icon [name]="item.icon" class="text-link" />
                {{ item.label }}
              </a>
            } @else {
              <span
                role="link"
                aria-disabled="true"
                title="Not part of this demo"
                class="flex h-9 cursor-not-allowed items-center gap-2 px-3 font-medium whitespace-nowrap text-fg-muted/70"
              >
                <ui-icon [name]="item.icon" />
                {{ item.label }}
              </span>
            }
          </li>
        }
      </ul>
    </nav>
  `,
})
export class MainNav {
  readonly items = input.required<readonly NavItem[]>();
}
