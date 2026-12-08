import { inject } from '@angular/core';
import { Router, type Routes } from '@angular/router';
import { NotFoundPage } from './shell/not-found-page';

export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'dashboard' },
  {
    path: 'dashboard',
    title: 'Dashboard',
    loadChildren: () => import('@features/dashboard/dashboard.routes'),
  },
  {
    // The accounts list is "My accounts" on the dashboard; a bare /accounts goes there.
    path: 'accounts',
    pathMatch: 'full',
    redirectTo: ({ queryParams }) =>
      inject(Router).createUrlTree(['/dashboard'], { queryParams, fragment: 'my-accounts' }),
  },
  {
    path: 'accounts',
    loadChildren: () => import('@features/account/account.routes'),
  },
  { path: '**', title: 'Page not found', component: NotFoundPage },
];
