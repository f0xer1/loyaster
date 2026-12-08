import { type Routes } from '@angular/router';
import { DashboardPage } from './dashboard-page';
import { AccountsStore } from './data-access/accounts-store';
import { WorkQueueStore } from './data-access/work-queue-store';

export default [
  {
    path: '',
    // Stores live as long as the route: leaving the dashboard drops their state.
    providers: [AccountsStore, WorkQueueStore],
    component: DashboardPage,
  },
] satisfies Routes;
