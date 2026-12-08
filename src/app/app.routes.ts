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
  { path: '**', title: 'Page not found', component: NotFoundPage },
];
