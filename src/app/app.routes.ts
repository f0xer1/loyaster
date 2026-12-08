import { type Routes } from '@angular/router';
import { NotFoundPage } from './shell/not-found-page';

export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'dashboard' },
  {
    path: 'dashboard',
    title: 'Dashboard',
    loadChildren: () => import('@features/dashboard/dashboard.routes'),
  },
  // There is no accounts list screen; the "Accounts" tab lands on the dashboard table.
  { path: 'accounts', pathMatch: 'full', redirectTo: 'dashboard' },
  {
    path: 'accounts',
    loadChildren: () => import('@features/account/account.routes'),
  },
  // Temporary review page for shared/ui; removed before release.
  {
    path: 'kit',
    title: 'UI kit',
    loadComponent: () => import('./shell/kit-page').then((m) => m.KitPage),
  },
  { path: '**', title: 'Page not found', component: NotFoundPage },
];
