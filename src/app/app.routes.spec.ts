import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter, Router, type Routes } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { routes } from './app.routes';

@Component({ template: 'page' })
class Page {}

const testRoutes: Routes = [
  ...routes.filter((route) => route.path === 'accounts' && route.canActivate),
  { path: 'dashboard', component: Page },
];

describe('app routes', () => {
  it('redirects a bare /accounts to "My accounts", keeping its query', async () => {
    TestBed.configureTestingModule({ providers: [provideRouter(testRoutes)] });
    const harness = await RouterTestingHarness.create();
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
