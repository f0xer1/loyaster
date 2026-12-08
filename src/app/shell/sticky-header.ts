import { DOCUMENT } from '@angular/common';
import { DestroyRef, Directive, ElementRef, afterNextRender, inject } from '@angular/core';

const HEIGHT_VAR = '--app-header-height';

/** Feeds the root's `scroll-padding-top`, so anchors and focused elements stop below the header. */
@Directive({ selector: '[appStickyHeader]' })
export class StickyHeader {
  constructor() {
    const host = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
    const root = inject(DOCUMENT).documentElement;
    const destroyRef = inject(DestroyRef);

    afterNextRender(() => {
      const observer = new ResizeObserver(() => {
        root.style.setProperty(HEIGHT_VAR, `${host.offsetHeight}px`);
      });
      observer.observe(host);
      destroyRef.onDestroy(() => {
        observer.disconnect();
        root.style.removeProperty(HEIGHT_VAR);
      });
    });
  }
}
