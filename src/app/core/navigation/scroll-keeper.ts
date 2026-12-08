import { DOCUMENT, ViewportScroller } from '@angular/common';
import { DestroyRef, Injectable, inject } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { NavigationEnd, NavigationSkipped, Router, Scroll } from '@angular/router';
import { ScrollMotion } from './scroll-motion';
import { sectionOf } from './section-link';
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
  #section: { readonly id: number; readonly target: string } | null = null;

  constructor() {
    const window = this.#document.defaultView;
    if (!window) return;
    const userInput$ = merge(
      ...USER_INPUT.map((type) => fromEvent(window, type, { capture: true, passive: true })),
    );

    const router = inject(Router);
    router.events
      .pipe(
        tap((event) => {
          if (event instanceof NavigationEnd || event instanceof NavigationSkipped) {
            const navigation = router.currentNavigation();
            const section = sectionOf(navigation);
            this.#section = section && navigation ? { id: navigation.id, target: section } : null;
          }
        }),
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
    const section = this.#section?.id === event.routerEvent.id ? this.#section.target : null;
    if (section) {
      this.#scrollToSection(section);
      return this.#motion.samePage
        ? null
        : () => {
            this.#scrollToSection(section, false);
          };
    }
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

  // No behavior: the root's scroll-behavior makes it smooth on the same page only.
  #scrollToSection(id: string, focus = true): void {
    const target = this.#document.getElementById(id);
    if (!target) {
      this.#scroller.scrollToPosition([0, 0]);
      return;
    }
    target.scrollIntoView({ block: 'start' });
    if (focus) target.focus({ preventScroll: true });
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
