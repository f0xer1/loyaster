import { Component, computed, effect, inject, input } from '@angular/core';
import { RoleService } from '@core/auth/role-service';
import { ToastService } from '@core/toast/toast-service';
import { type Account } from '@shared/models/account';
import { Badge, Card, PageSection, Skeleton } from '@shared/ui';
import { DETAILS_SECTIONS } from './account-sections';
import { AccountDetailStore } from './data-access/account-detail-store';
import { PoliciesStore } from './data-access/policies-store';
import { AccountHeader } from './ui/account-header';
import { AttentionCard } from './ui/attention-card';
import { Breadcrumb, type Crumb } from './ui/breadcrumb';
import { ComplianceList } from './ui/compliance-list';
import { DetailsNav } from './ui/details-nav';
import { MessageList } from './ui/message-list';
import { MetricCards } from './ui/metric-cards';
import { PolicyCards } from './ui/policy-cards';
import { Recommendations } from './ui/recommendations';
import { StatusStepper } from './ui/status-stepper';
import { WinnabilityPanel } from './ui/winnability-panel';

@Component({
  selector: 'app-account-page',
  imports: [
    Breadcrumb,
    Badge,
    Card,
    PageSection,
    Skeleton,
    AccountHeader,
    AttentionCard,
    MetricCards,
    PolicyCards,
    StatusStepper,
    ComplianceList,
    DetailsNav,
    WinnabilityPanel,
    Recommendations,
    MessageList,
  ],
  templateUrl: './account-page.html',
})
export class AccountPage {
  /** From accountResolver, bound by withComponentInputBinding. */
  readonly account = input.required<Account>();
  protected readonly policies = inject(PoliciesStore);
  protected readonly detail = inject(AccountDetailStore);
  protected readonly roles = inject(RoleService);
  protected readonly sections = DETAILS_SECTIONS;
  readonly #toasts = inject(ToastService);

  protected readonly crumbs = computed<Crumb[]>(() => [
    { label: 'Dashboard', link: '/dashboard' },
    { label: 'Accounts', link: '/dashboard' },
    { label: this.account().name },
  ]);

  constructor() {
    // Runs again when the router reuses the page for another account id.
    effect(() => {
      const id = this.account().id;
      this.policies.load(id);
      this.detail.setAccount(id);
    });
  }

  protected openDetails(id: string): void {
    if (id === 'winnability') this.scrollTo(id);
    else this.notInDemo('This section');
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
