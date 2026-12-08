import { ViewportScroller } from '@angular/common';
import { Component, computed, inject } from '@angular/core';
import { Router } from '@angular/router';
import { pathOf } from '@core/navigation/url-path';
import { Skeleton } from '@shared/ui';

/** Fades in after 150 ms so quick navigations never flash it. */
@Component({
  selector: 'app-page-skeleton',
  imports: [Skeleton],
  host: {
    class:
      'absolute inset-x-0 top-4 bottom-0 z-25 block bg-bg opacity-0 animate-[fade-in_200ms_ease-out_150ms_forwards]',
    // The link may be far down the old page; the router saved that position for Back already.
    '(animationstart)': 'scrollToTop()',
  },
  templateUrl: './page-skeleton.html',
})
export class PageSkeleton {
  readonly #scroller = inject(ViewportScroller);
  protected readonly cards = [1, 2, 3, 4];

  protected scrollToTop(): void {
    this.#scroller.scrollToPosition([0, 0], { behavior: 'instant' });
  }
}

export function pendingPage() {
  const router = inject(Router);
  return computed(() => {
    const navigation = router.currentNavigation();
    if (!navigation) return false;
    const target = navigation.finalUrl ?? navigation.extractedUrl;
    return pathOf(target) !== pathOf(router.parseUrl(router.url));
  });
}
