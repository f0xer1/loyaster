import { DOCUMENT } from '@angular/common';
import { Injectable, inject } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { NavigationEnd, NavigationSkipped, Router } from '@angular/router';
import { filter } from 'rxjs';
import { pathOf } from './url-path';

/** Set on the root while the router's next scroll should animate; base.css reads it. */
export const SMOOTH_SCROLL_ATTR = 'data-smooth-scroll';

/**
 * Animates the router's scroll when the page stays the same: "Accounts" on the dashboard
 * glides to "My accounts", "Dashboard" glides back to the top. A new page still jumps:
 * it is still loading, and an animation from the old position would only show that.
 *
 * The router scrolls to anchors and to the top without a `behavior`, so the root's
 * `scroll-behavior` decides. Restoring a position on Back passes `instant` and is not
 * affected, nor is `ScrollKeeper`. Reduced motion turns the animation off in CSS.
 */
@Injectable({ providedIn: 'root' })
export class ScrollMotion {
  readonly #router = inject(Router);
  readonly #root = inject(DOCUMENT).documentElement;
  #path: string | null = null;
  #samePage = false;

  /** True when the last navigation kept the page: only the query or fragment changed. */
  get samePage(): boolean {
    return this.#samePage;
  }

  constructor() {
    this.#router.events
      .pipe(
        filter((event) => event instanceof NavigationEnd || event instanceof NavigationSkipped),
        takeUntilDestroyed(),
      )
      .subscribe((event) => {
        // A skipped navigation is a click on the link to the URL already shown.
        const path =
          event instanceof NavigationEnd
            ? pathOf(this.#router.parseUrl(event.urlAfterRedirects))
            : this.#path;
        this.#samePage = path !== null && path === this.#path;
        this.#root.toggleAttribute(SMOOTH_SCROLL_ATTR, this.#samePage);
        this.#path = path;
      });
  }
}
