import { DOCUMENT } from '@angular/common';
import { DestroyRef, Directive, ElementRef, afterNextRender, inject } from '@angular/core';

const HEIGHT_VAR = '--app-header-height';

/**
 * Publishes the header's height as a CSS variable on the root element. The root's
 * `scroll-padding-top` uses it, so anchors and focused elements stop below the header.
 * A ResizeObserver keeps it right when the header changes size: breakpoints, zoom,
 * a long greeting that wraps.
 */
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
