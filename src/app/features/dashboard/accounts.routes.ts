import { type Routes } from '@angular/router';
import { AccountsPage } from './accounts-page';
import { AccountsStore } from './data-access/accounts-store';

/** The accounts list reuses the dashboard's table, store and URL query. */
export default [
  {
    path: '',
    providers: [AccountsStore],
    component: AccountsPage,
  },
] satisfies Routes;
