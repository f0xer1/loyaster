import { type Routes } from '@angular/router';
import { DashboardPage } from './dashboard-page/dashboard-page';
import { AccountsStore } from './data-access/accounts-store';
import { WorkQueueStore } from './data-access/work-queue-store';

export default [
  {
    path: '',
    // Route-scoped stores: leaving the dashboard drops their state.
    providers: [AccountsStore, WorkQueueStore],
    component: DashboardPage,
  },
] satisfies Routes;
