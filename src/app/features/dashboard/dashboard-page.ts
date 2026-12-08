import { Component, inject } from '@angular/core';
import { AccountsStore } from './data-access/accounts-store';

@Component({
  selector: 'app-dashboard-page',
  template: `
    <h1 class="text-xl font-semibold">Dashboard</h1>
    <p>{{ accounts.state().status }}: {{ accounts.rangeLabel() }}</p>
  `,
})
export class DashboardPage {
  protected readonly accounts = inject(AccountsStore);
}
