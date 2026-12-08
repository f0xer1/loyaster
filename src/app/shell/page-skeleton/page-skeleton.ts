import { ViewportScroller } from '@angular/common';
import { Component, inject } from '@angular/core';
import { Skeleton } from '@shared/ui';

@Component({
  selector: 'app-page-skeleton',
  imports: [Skeleton],
  host: {
    class:
      'absolute inset-x-0 top-4 bottom-0 z-25 block bg-bg opacity-0 animate-[fade-in_200ms_ease-out_150ms_forwards]',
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
