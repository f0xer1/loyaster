import { Component, type ElementRef, viewChild } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ToastOutlet } from './shell/toast-outlet/toast-outlet';
import { MainNav } from './shell/main-nav/main-nav';
import { NavigationProgress } from './shell/navigation-progress/navigation-progress';
import { PageSkeleton } from './shell/page-skeleton/page-skeleton';
import { pendingPage } from './core/navigation/pending-page';
import { NAV_ITEMS } from './shell/constants/nav-items';
import { StickyHeader } from './shell/directives/sticky-header';
import { TopBar } from './shell/top-bar/top-bar';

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
  templateUrl: './app.html',
})
export class App {
  protected readonly navItems = NAV_ITEMS;
  protected readonly pendingPage = pendingPage();
  private readonly main = viewChild.required<ElementRef<HTMLElement>>('main');

  /** A `#main` fragment would be a router navigation, so focus is moved directly. */
  protected skipToMain(event: Event): void {
    event.preventDefault();
    this.main().nativeElement.focus();
  }
}
