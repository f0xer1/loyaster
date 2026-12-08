import { type Routes } from '@angular/router';
import { AccountPage } from './account-page';
import { accountResolver, accountTitleResolver } from './data-access/account-resolver';
import { PoliciesStore } from './data-access/policies-store';

export default [
  {
    path: ':id',
    resolve: { account: accountResolver },
    providers: [PoliciesStore],
    title: accountTitleResolver,
    component: AccountPage,
  },
] satisfies Routes;
