import { Component, computed, input } from '@angular/core';
import { type Account } from '@shared/models/account';
import { Avatar } from '@shared/ui';

@Component({
  selector: 'app-account-header',
  imports: [Avatar],
  host: { class: 'flex items-center gap-5' },
  template: `
    <ui-avatar [name]="account().name" size="lg" />
    <div class="min-w-0">
      <h1 class="text-2xl font-bold">{{ account().name }}</h1>
      <dl class="mt-2 flex flex-wrap gap-x-5 gap-y-2">
        <div>
          <dt class="sr-only">Address</dt>
          <dd>
            {{ account().address[0] }}<br />
            {{ account().address[1] }}
          </dd>
        </div>
        @for (fact of facts(); track fact.label) {
          <div class="border-l border-line pl-5">
            <dt class="text-xs text-fg-secondary uppercase">{{ fact.label }}</dt>
            <dd>{{ fact.value }}</dd>
          </div>
        }
      </dl>
    </div>
  `,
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
