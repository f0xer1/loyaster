import { Component, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import {
  NavigationCancel,
  NavigationEnd,
  NavigationError,
  NavigationStart,
  Router,
} from '@angular/router';
import { filter, map } from 'rxjs';

/**
 * A thin bar at the top while a navigation waits for lazy code or a resolver, so a click
 * on an account never looks ignored. It appears only after a short delay, which keeps
 * instant query-param navigations (filters, sort, paging) from flashing it.
 */
@Component({
  selector: 'app-navigation-progress',
  host: { class: 'pointer-events-none fixed inset-x-0 top-0 z-50 block h-0.5' },
  template: `
    @if (navigating()) {
      <div
        role="progressbar"
        aria-label="Loading page"
        class="h-full origin-left animate-[nav-progress_8s_cubic-bezier(0.1,0.7,0.2,1)_forwards] bg-link opacity-0 [animation-delay:150ms]"
      ></div>
    }
  `,
})
export class NavigationProgress {
  protected readonly navigating = toSignal(
    inject(Router).events.pipe(
      filter(
        (event) =>
          event instanceof NavigationStart ||
          event instanceof NavigationEnd ||
          event instanceof NavigationCancel ||
          event instanceof NavigationError,
      ),
      map((event) => event instanceof NavigationStart),
    ),
    { initialValue: false },
  );
}
