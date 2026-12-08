import { type Routes } from '@angular/router';
import { roleGuard } from '@core/auth/role-guard';
import { AccountPage } from './account-page/account-page';
import { accountResolver, accountTitleResolver } from './data-access/account-resolver';
import { AccountDetailStore } from './data-access/account-detail-store';
import { PoliciesStore } from './data-access/policies-store';
import { PolicyFormDialog } from './policy-form/policy-form-dialog/policy-form-dialog';

const canWritePolicies = roleGuard('policy:write', 'Viewers cannot edit policies.');

export default [
  {
    path: ':id',
    resolve: { account: accountResolver },
    providers: [AccountDetailStore, PoliciesStore],
    title: accountTitleResolver,
    component: AccountPage,
    children: [
      {
        path: 'policies/new',
        title: 'Add policy',
        canActivate: [canWritePolicies],
        component: PolicyFormDialog,
      },
      {
        path: 'policies/:policyId/edit',
        title: 'Edit policy',
        canActivate: [canWritePolicies],
        component: PolicyFormDialog,
      },
    ],
  },
] satisfies Routes;
