import { type Routes } from '@angular/router';
import { AccountPage } from './account-page';

export default [{ path: ':id', title: 'Account', component: AccountPage }] satisfies Routes;
