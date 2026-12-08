import { Component, computed, effect, inject, input } from '@angular/core';
import { ToastService } from '@core/toast/toast-service';
import { type Account } from '@shared/models/account';
import { PageSection } from '@shared/ui';
import { PoliciesStore } from './data-access/policies-store';
import { AccountHeader } from './ui/account-header';
import { AttentionCard } from './ui/attention-card';
import { Breadcrumb, type Crumb } from './ui/breadcrumb';
import { MetricCards } from './ui/metric-cards';

@Component({
  selector: 'app-account-page',
  imports: [Breadcrumb, PageSection, AccountHeader, AttentionCard, MetricCards],
  templateUrl: './account-page.html',
})
export class AccountPage {
  /** From accountResolver, bound by withComponentInputBinding. */
  readonly account = input.required<Account>();
  protected readonly policies = inject(PoliciesStore);
  readonly #toasts = inject(ToastService);

  protected readonly crumbs = computed<Crumb[]>(() => [
    { label: 'Dashboard', link: '/dashboard' },
    { label: 'Accounts', link: '/dashboard' },
    { label: this.account().name },
  ]);

  constructor() {
    // Runs again when the router reuses the page for another account id.
    effect(() => {
      this.policies.load(this.account().id);
    });
  }

  protected notInDemo(what: string): void {
    this.#toasts.info(`${what} is not part of this demo.`);
  }

  protected scrollTo(id: string): void {
    const target = document.getElementById(id);
    target?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    target?.focus({ preventScroll: true });
  }
}
