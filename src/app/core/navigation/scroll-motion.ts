import { DOCUMENT } from '@angular/common';
import { Injectable, inject } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { NavigationEnd, NavigationSkipped, Router } from '@angular/router';
import { filter } from 'rxjs';
import { pathOf } from './url-path';

export const SMOOTH_SCROLL_ATTR = 'data-smooth-scroll';

/** The router scrolls without a `behavior`, so the root's `scroll-behavior` (set here) decides. */
@Injectable({ providedIn: 'root' })
export class ScrollMotion {
  readonly #router = inject(Router);
  readonly #root = inject(DOCUMENT).documentElement;
  #path: string | null = null;
  #samePage = false;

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
