import { Component, computed, input } from '@angular/core';
import { type Account } from '@shared/models/account';
import { Avatar } from '@shared/ui';

@Component({
  selector: 'app-account-header',
  imports: [Avatar],
  host: { class: 'flex items-center gap-5' },
  templateUrl: './account-header.html',
})
export class AccountHeader {
  readonly account = input.required<Account>();

  protected readonly facts = computed(() => {
    const account = this.account();
    return [
      { label: 'Existing account', value: account.existingAccountNo },
      { label: 'Broker', value: account.broker },
      { label: 'Underwriter', value: account.underwriter },
    ];
  });
}
