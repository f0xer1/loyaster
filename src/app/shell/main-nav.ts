import { Component, computed, inject, input } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router, RouterLink } from '@angular/router';
import { QueryMemory } from '@core/navigation/query-memory';
import { pathOf } from '@core/navigation/url-path';
import { Icon } from '@shared/ui/icon';
import { filter, map } from 'rxjs';
import { type NavItem, type NavLink } from './nav-items';

const ACTIVE = 'border-line bg-primary-soft text-fg';
const IDLE = 'border-transparent text-fg-secondary hover:bg-row-hover hover:text-fg';

@Component({
  selector: 'app-main-nav',
  imports: [RouterLink, Icon],
  template: `
    <nav aria-label="Main" class="-mx-1 overflow-x-auto">
      <ul class="flex gap-1 px-1 py-1">
        @for (item of items(); track item.label) {
          <li>
            @if (item.link; as link) {
              <a
                [routerLink]="link.path"
                [queryParams]="queryMemory.forPath(link.path)"
                [fragment]="link.fragment"
                [attr.aria-current]="ariaCurrent(link)"
                [class]="ariaCurrent(link) ? active : idle"
                class="flex h-9 items-center gap-2 rounded-sm border px-3 font-medium whitespace-nowrap no-underline"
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

  protected readonly queryMemory = inject(QueryMemory);
  protected readonly active = ACTIVE;
  protected readonly idle = IDLE;

  readonly #router = inject(Router);
  readonly #path = toSignal(
    this.#router.events.pipe(
      filter((event) => event instanceof NavigationEnd),
      map((event) => pathOf(this.#router.parseUrl(event.urlAfterRedirects))),
    ),
    { initialValue: pathOf(this.#router.parseUrl(this.#router.url)) },
  );
  readonly #section = computed(() => this.#path().split('/')[1] ?? '');

  /**
   * "page" when the item links to the page shown, "true" when the page sits inside the
   * item's section (an account under Accounts), otherwise no attribute.
   */
  protected ariaCurrent(link: NavLink): 'page' | 'true' | null {
    if (link.section !== this.#section()) return null;
    return link.path === this.#path() ? 'page' : 'true';
  }
}
