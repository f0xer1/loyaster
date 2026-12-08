import { inject } from '@angular/core';
import { type ActivatedRouteSnapshot, RedirectCommand, Router, type Routes } from '@angular/router';
import { toSection } from '@core/navigation/section-link';
import { NotFoundPage } from './shell/not-found-page/not-found-page';

export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'dashboard' },
  {
    path: 'dashboard',
    title: 'Dashboard',
    loadChildren: () => import('@features/dashboard/dashboard.routes'),
  },
  {
    path: 'accounts',
    pathMatch: 'full',
    children: [],
    // A guard, not redirectTo: only a RedirectCommand carries the scroll target.
    canActivate: [
      ({ queryParams }: ActivatedRouteSnapshot) =>
        new RedirectCommand(
          inject(Router).createUrlTree(['/dashboard'], { queryParams }),
          toSection('my-accounts'),
        ),
    ],
  },
  {
    path: 'accounts',
    loadChildren: () => import('@features/account/account.routes'),
  },
  { path: '**', title: 'Page not found', component: NotFoundPage },
];
