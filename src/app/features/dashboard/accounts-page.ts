import { Component, computed, inject } from '@angular/core';
import { Card, Paginator } from '@shared/ui';
import { PAGE_SIZES } from './data-access/accounts-query';
import { AccountsStore } from './data-access/accounts-store';
import { AccountsTable } from './ui/accounts-table';
import { AccountsToolbar } from './ui/accounts-toolbar';

/**
 * The full accounts list behind the "Accounts" tab. It is the dashboard's table on a
 * page of its own, with the same URL-driven search, filters, sort and paging.
 */
@Component({
  selector: 'app-accounts-page',
  imports: [Card, Paginator, AccountsTable, AccountsToolbar],
  templateUrl: './accounts-page.html',
})
export class AccountsPage {
  protected readonly accounts = inject(AccountsStore);
  protected readonly pageSizes = PAGE_SIZES;
  protected readonly caption = computed(
    () => `Accounts, page ${this.accounts.query().page} of ${this.accounts.pageCount()}`,
  );
}
