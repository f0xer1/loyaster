import { Component, computed, inject, input } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router, RouterLink } from '@angular/router';
import { QueryMemory } from '@core/navigation/query-memory';
import { pathOf } from '@core/navigation/url-path';
import { Icon } from '@shared/ui/icon/icon';
import { filter, map } from 'rxjs';
import { type NavItem, type NavLink } from '../nav-items';

const ACTIVE = 'border-line bg-primary-soft text-fg';
const IDLE = 'border-transparent text-fg-secondary hover:bg-row-hover hover:text-fg';

@Component({
  selector: 'app-main-nav',
  imports: [RouterLink, Icon],
  templateUrl: './main-nav.html',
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

  /** "true" (not "page") for a page inside the item's section, e.g. an account under Accounts. */
  protected ariaCurrent(link: NavLink): 'page' | 'true' | null {
    if (link.section !== this.#section()) return null;
    return link.path === this.#path() ? 'page' : 'true';
  }
}
