import { DOCUMENT, ViewportScroller } from '@angular/common';
import { type EnvironmentProviders, inject, provideAppInitializer } from '@angular/core';
import { QueryMemory } from './query-memory';
import { ScrollKeeper, anchorOffset } from './scroll-keeper';
import { ScrollMotion } from './scroll-motion';

export function provideAppNavigation(): EnvironmentProviders {
  return provideAppInitializer(() => {
    // Created eagerly so they see the first navigation.
    inject(QueryMemory);
    inject(ScrollKeeper);
    inject(ScrollMotion);
    const root = inject(DOCUMENT).documentElement;
    // CSS `scroll-padding-top` is the single source of the header offset (0 when not sticky).
    inject(ViewportScroller).setOffset(() => [0, anchorOffset(root)]);
  });
}
