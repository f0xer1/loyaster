import { Injectable, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { NavigationEnd, type Params, Router } from '@angular/router';
import { filter } from 'rxjs';
import { pathOf } from './url-path';

/**
 * Remembers the last query params seen on each page path, so links back to a list
 * (the nav, breadcrumbs) return to it as the user left it: same filters, sort and page.
 * The URL stays the source of truth; this only decides which URL a link points to.
 */
@Injectable({ providedIn: 'root' })
export class QueryMemory {
  readonly #router = inject(Router);
  readonly #byPath = signal<ReadonlyMap<string, Params>>(new Map());

  constructor() {
    this.#router.events
      .pipe(
        filter((event) => event instanceof NavigationEnd),
        takeUntilDestroyed(),
      )
      .subscribe((event) => {
        this.#remember(event.urlAfterRedirects);
      });
  }

  /** Query params last used on `path` (for example `/dashboard`), or none. */
  forPath(path: string): Params {
    return this.#byPath().get(path) ?? {};
  }

  #remember(url: string): void {
    const tree = this.#router.parseUrl(url);
    this.#byPath.update((byPath) => new Map(byPath).set(pathOf(tree), tree.queryParams));
  }
}
