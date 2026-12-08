import { DOCUMENT, ViewportScroller } from '@angular/common';
import { type EnvironmentProviders, inject, provideAppInitializer } from '@angular/core';
import { QueryMemory } from './query-memory';
import { ScrollKeeper, anchorOffset } from './scroll-keeper';
import { ScrollMotion } from './scroll-motion';

export function provideAppNavigation(): EnvironmentProviders {
  return provideAppInitializer(() => {
    inject(QueryMemory);
    inject(ScrollKeeper);
    inject(ScrollMotion);
    const root = inject(DOCUMENT).documentElement;
    inject(ViewportScroller).setOffset(() => [0, anchorOffset(root)]);
  });
}
