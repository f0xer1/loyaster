import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ToastOutlet } from './shell/toast-outlet';
import { MainNav } from './shell/main-nav';
import { NavigationProgress } from './shell/navigation-progress';
import { NAV_ITEMS } from './shell/nav-items';
import { TopBar } from './shell/top-bar';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, ToastOutlet, TopBar, MainNav, NavigationProgress],
  template: `
    <app-navigation-progress />
    <a
      href="#main"
      class="sr-only rounded-sm bg-primary-solid px-3 py-2 text-on-primary focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50"
    >
      Skip to main content
    </a>
    <app-top-bar />
    <div class="mx-auto max-w-page px-4 sm:px-6 lg:px-8">
      <app-main-nav [items]="navItems" class="block py-3" />
      <main id="main" tabindex="-1" class="pb-12 focus:outline-none">
        <router-outlet />
      </main>
    </div>
    <app-toast-outlet />
  `,
})
export class App {
  protected readonly navItems = NAV_ITEMS;
}
