import { Component, type ElementRef, viewChild } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ToastOutlet } from './shell/toast-outlet';
import { MainNav } from './shell/main-nav';
import { NavigationProgress } from './shell/navigation-progress';
import { PageSkeleton, pendingPage } from './shell/page-skeleton';
import { NAV_ITEMS } from './shell/nav-items';
import { StickyHeader } from './shell/sticky-header';
import { TopBar } from './shell/top-bar';

@Component({
  selector: 'app-root',
  imports: [
    RouterOutlet,
    ToastOutlet,
    TopBar,
    MainNav,
    NavigationProgress,
    PageSkeleton,
    StickyHeader,
  ],
  template: `
    <app-navigation-progress />
    <a
      href="#main"
      class="sr-only rounded-sm bg-primary-solid px-3 py-2 text-on-primary focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50"
      (click)="skipToMain($event)"
    >
      Skip to main content
    </a>
    <!-- Below CDK overlays (z-index 1000), so menus and dialogs still cover it. -->
    <header
      appStickyHeader
      class="z-30 bg-bg sticky-header:sticky sticky-header:top-0 sticky-header:border-b sticky-header:border-line"
    >
      <app-top-bar />
      <div class="mx-auto max-w-page px-4 sm:px-6 lg:px-8">
        <app-main-nav [items]="navItems" class="block py-3" />
      </div>
    </header>
    <div class="mx-auto max-w-page px-4 sm:px-6 lg:px-8">
      <main #main id="main" tabindex="-1" class="relative pt-4 pb-12 focus:outline-none">
        <router-outlet />
        @if (pendingPage()) {
          <app-page-skeleton />
        }
      </main>
    </div>
    <app-toast-outlet />
  `,
})
export class App {
  protected readonly navItems = NAV_ITEMS;
  protected readonly pendingPage = pendingPage();
  private readonly main = viewChild.required<ElementRef<HTMLElement>>('main');

  /** Moves focus without touching the URL: a `#main` fragment would be a router navigation. */
  protected skipToMain(event: Event): void {
    event.preventDefault();
    this.main().nativeElement.focus();
  }
}
