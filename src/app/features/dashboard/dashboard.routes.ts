import { type Routes } from '@angular/router';
import { DashboardPage } from './dashboard-page';
import { AccountsStore } from './data-access/accounts-store';

export default [
  {
    path: '',
    // Stores live as long as the route: leaving the dashboard drops their state.
    providers: [AccountsStore],
    component: DashboardPage,
  },
] satisfies Routes;
