import { type Routes } from '@angular/router';
import { AccountPage } from './account-page';
import { accountResolver, accountTitleResolver } from './data-access/account-resolver';

export default [
  {
    path: ':id',
    resolve: { account: accountResolver },
    title: accountTitleResolver,
    component: AccountPage,
  },
] satisfies Routes;
