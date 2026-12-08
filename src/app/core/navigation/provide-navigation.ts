import { DOCUMENT, ViewportScroller } from '@angular/common';
import { type EnvironmentProviders, inject, provideAppInitializer } from '@angular/core';
import { QueryMemory } from './query-memory';
import { ScrollKeeper, anchorOffset } from './scroll-keeper';
import { ScrollMotion } from './scroll-motion';

/**
 * App-wide navigation set-up, next to `withInMemoryScrolling` in the router config:
 * - anchor scrolling stops below the sticky header. The offset is read from the root's
 *   `scroll-padding-top`, the same value that keeps focused elements out from under the
 *   header (WCAG 2.4.11), so CSS is the single source and it is 0 when the header is not sticky;
 * - `ScrollKeeper` holds the router's scroll target while late data changes the page height;
 * - `ScrollMotion` animates the router's scroll when the page stays the same;
 * - `QueryMemory` starts before the first navigation ends, so it sees every page.
 */
export function provideAppNavigation(): EnvironmentProviders {
  return provideAppInitializer(() => {
    inject(QueryMemory);
    inject(ScrollKeeper);
    inject(ScrollMotion);
    const root = inject(DOCUMENT).documentElement;
    inject(ViewportScroller).setOffset(() => [0, anchorOffset(root)]);
  });
}
