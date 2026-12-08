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

/** The 150 ms animation delay keeps instant query-param navigations from flashing the bar. */
@Component({
  selector: 'app-navigation-progress',
  host: { class: 'pointer-events-none fixed inset-x-0 top-0 z-50 block h-0.5' },
  templateUrl: './navigation-progress.html',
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
