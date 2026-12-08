import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter, Router, type Routes } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { QueryMemory } from '@core/navigation/query-memory';
import { routes } from '../app.routes';
import { MainNav } from './main-nav';
import { NAV_ITEMS } from './nav-items';

@Component({ template: 'page' })
class Page {}

/** The app's `/accounts` redirect with stub pages in place of the lazy features. */
const testRoutes: Routes = [
  ...routes.filter((route) => route.path === 'accounts' && route.canActivate),
  { path: 'dashboard', component: Page },
  { path: 'accounts/:id', component: Page },
];

describe('MainNav', () => {
  let harness: RouterTestingHarness;

  beforeEach(async () => {
    TestBed.configureTestingModule({ providers: [provideRouter(testRoutes)] });
    // The app starts it in an initializer (provideAppNavigation), before any navigation.
    TestBed.inject(QueryMemory);
    harness = await RouterTestingHarness.create();
  });

  function renderNav(): HTMLElement {
    const fixture = TestBed.createComponent(MainNav);
    fixture.componentRef.setInput('items', NAV_ITEMS);
    fixture.detectChanges();
    return fixture.nativeElement as HTMLElement;
  }

  const link = (nav: HTMLElement, name: string) =>
    [...nav.querySelectorAll('a')].find((a) => a.textContent.trim() === name);

  it('marks Dashboard as the current page on the dashboard', async () => {
    await harness.navigateByUrl('/dashboard');
    const nav = renderNav();
    expect(link(nav, 'Dashboard')?.getAttribute('aria-current')).toBe('page');
    expect(link(nav, 'Accounts')?.getAttribute('aria-current')).toBeNull();
  });

  it('marks Accounts as the current section on an account page', async () => {
    await harness.navigateByUrl('/accounts/103');
    const nav = renderNav();
    expect(link(nav, 'Accounts')?.getAttribute('aria-current')).toBe('true');
    expect(link(nav, 'Dashboard')?.getAttribute('aria-current')).toBeNull();
  });

  it('links Accounts to the dashboard with the query it was left with', async () => {
    await harness.navigateByUrl('/dashboard?status=Active&page=2');
    await harness.navigateByUrl('/accounts/103');
    const nav = renderNav();
    expect(link(nav, 'Accounts')?.getAttribute('href')).toBe('/dashboard?status=Active&page=2');
    expect(link(nav, 'Dashboard')?.getAttribute('href')).toBe('/dashboard?status=Active&page=2');
  });

  it('redirects a bare /accounts to "My accounts", keeping its query', async () => {
    const router = TestBed.inject(Router);
    const sections: unknown[] = [];
    router.events.subscribe(() =>
      sections.push(router.currentNavigation()?.extras.state?.['section']),
    );
    await harness.navigateByUrl('/accounts?q=mar');
    expect(router.url).toBe('/dashboard?q=mar');
    expect(sections).toContain('my-accounts');
  });
});
