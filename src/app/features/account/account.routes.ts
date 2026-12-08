import { type Routes } from '@angular/router';
import { AccountPage } from './account-page';
import { accountResolver, accountTitleResolver } from './data-access/account-resolver';
import { AccountDetailStore } from './data-access/account-detail-store';
import { PoliciesStore } from './data-access/policies-store';
import { PolicyFormDialog } from './policy-form/policy-form-dialog';

export default [
  {
    path: ':id',
    resolve: { account: accountResolver },
    providers: [AccountDetailStore, PoliciesStore],
    title: accountTitleResolver,
    component: AccountPage,
    children: [
      { path: 'policies/new', title: 'Add policy', component: PolicyFormDialog },
      { path: 'policies/:policyId/edit', title: 'Edit policy', component: PolicyFormDialog },
    ],
  },
] satisfies Routes;
