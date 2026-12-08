import { Component, computed, effect, inject, input } from '@angular/core';
import { type Account } from '@shared/models/account';
import { PoliciesStore } from './data-access/policies-store';
import { Breadcrumb, type Crumb } from './ui/breadcrumb';

@Component({
  selector: 'app-account-page',
  imports: [Breadcrumb],
  template: `
    <app-breadcrumb [crumbs]="crumbs()" class="mb-5 block" />
    <h1 class="text-2xl font-semibold">{{ account().name }}</h1>
  `,
})
export class AccountPage {
  /** From accountResolver, bound by withComponentInputBinding. */
  readonly account = input.required<Account>();
  protected readonly policies = inject(PoliciesStore);

  constructor() {
    // Runs again when the router reuses the page for another account id.
    effect(() => {
      this.policies.load(this.account().id);
    });
  }

  protected readonly crumbs = computed<Crumb[]>(() => [
    { label: 'Dashboard', link: '/dashboard' },
    { label: 'Accounts', link: '/dashboard' },
    { label: this.account().name },
  ]);
}
