import { Component, computed, inject } from '@angular/core';
import { Router } from '@angular/router';
import { pathOf } from '@core/navigation/url-path';
import { Skeleton } from '@shared/ui';

/**
 * Covers the page while the router waits for the next one (lazy code, the account
 * resolver), shaped like a page: a header, a row of cards and a block. It fades in after
 * 150 ms, so quick navigations never flash it, and it ignores navigations that keep the
 * page (filters, sort, the policy dialog).
 */
@Component({
  selector: 'app-page-skeleton',
  imports: [Skeleton],
  host: {
    class:
      'absolute inset-x-0 top-4 bottom-0 z-10 block bg-bg opacity-0 animate-[fade-in_200ms_ease-out_150ms_forwards]',
  },
  template: `
    <div class="grid gap-6">
      <ui-skeleton size="block" [rows]="1" class="max-w-xl" />
      <div class="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        @for (card of cards; track card) {
          <div class="rounded-lg border border-line bg-surface p-5">
            <ui-skeleton size="line" [rows]="3" />
          </div>
        }
      </div>
      <div class="rounded-lg border border-line bg-surface p-5">
        <ui-skeleton [rows]="5" />
      </div>
    </div>
  `,
})
export class PageSkeleton {
  protected readonly cards = [1, 2, 3, 4];
}

/** True while a navigation to another page is pending. */
export function pendingPage() {
  const router = inject(Router);
  return computed(() => {
    const navigation = router.currentNavigation();
    if (!navigation) return false;
    const target = navigation.finalUrl ?? navigation.extractedUrl;
    return pathOf(target) !== pathOf(router.parseUrl(router.url));
  });
}
