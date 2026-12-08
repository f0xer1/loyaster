import { DOCUMENT, ViewportScroller } from '@angular/common';
import { DestroyRef, Injectable, inject } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { Router, Scroll } from '@angular/router';
import { ScrollMotion } from './scroll-motion';
import {
  EMPTY,
  Observable,
  filter,
  fromEvent,
  merge,
  switchMap,
  takeUntil,
  tap,
  timer,
} from 'rxjs';

/** Long enough for a slow mock API; the user's first input ends it earlier. */
const HOLD_MS = 5000;
const USER_INPUT = ['wheel', 'touchstart', 'keydown', 'pointerdown'] as const;

export function anchorOffset(root: HTMLElement): number {
  return Number.parseFloat(getComputedStyle(root).scrollPaddingTop) || 0;
}

/** The router scrolls once after render; late data then moves the target, so re-apply it on resize until user input. */
@Injectable({ providedIn: 'root' })
export class ScrollKeeper {
  readonly #document = inject(DOCUMENT);
  readonly #scroller = inject(ViewportScroller);
  readonly #motion = inject(ScrollMotion);

  constructor() {
    const window = this.#document.defaultView;
    if (!window) return;
    const userInput$ = merge(
      ...USER_INPUT.map((type) => fromEvent(window, type, { capture: true, passive: true })),
    );

    inject(Router)
      .events.pipe(
        filter((event) => event instanceof Scroll),
        switchMap((event) => {
          const reapply = this.#reapplyFor(event);
          if (!reapply) return EMPTY;
          return this.#resizes().pipe(takeUntil(merge(userInput$, timer(HOLD_MS))), tap(reapply));
        }),
        takeUntilDestroyed(inject(DestroyRef)),
      )
      .subscribe();
  }

  #reapplyFor(event: Scroll): (() => void) | null {
    // The same page is already loaded, and re-applying would cut ScrollMotion's animation.
    if (event.scrollBehavior === 'manual' || this.#motion.samePage) return null;
    const { position, anchor } = event;
    if (position) {
      return () => {
        this.#scroller.scrollToPosition(position, { behavior: 'instant' });
      };
    }
    if (anchor) {
      return () => {
        this.#scrollToAnchor(anchor);
      };
    }
    // Scrolled to the top: content growing below does not move it.
    return null;
  }

  /** Like ViewportScroller.scrollToAnchor, without moving focus again. */
  #scrollToAnchor(anchor: string): void {
    const target = this.#document.getElementById(anchor);
    if (!target) return;
    const root = this.#document.documentElement;
    const top = target.getBoundingClientRect().top + root.scrollTop - anchorOffset(root);
    this.#scroller.scrollToPosition([0, top], { behavior: 'instant' });
  }

  #resizes(): Observable<void> {
    return new Observable<void>((subscriber) => {
      // The observer also reports the size it starts with: only a change counts.
      let height = this.#document.body.offsetHeight;
      const observer = new ResizeObserver(() => {
        const next = this.#document.body.offsetHeight;
        if (next === height) return;
        height = next;
        subscriber.next();
      });
      observer.observe(this.#document.body);
      return () => {
        observer.disconnect();
      };
    });
  }
}
