import { type Routes } from '@angular/router';
import { DashboardPage } from './pages/dashboard-page/dashboard-page';
import { AccountsStore } from './store/accounts-store';
import { WorkQueueStore } from './store/work-queue-store';

export default [
  {
    path: '',
    // Route-scoped stores: leaving the dashboard drops their state.
    providers: [AccountsStore, WorkQueueStore],
    component: DashboardPage,
  },
] satisfies Routes;
