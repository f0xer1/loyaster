import { Component, computed, effect, inject, input } from '@angular/core';
import { ActivatedRoute, Router, RouterOutlet } from '@angular/router';
import { RoleService } from '@core/auth/role-service';
import { ToastService } from '@core/toast/toast-service';
import { type Account } from '@shared/models/account';
import { Badge, Button, Card, Icon, PageSection, Skeleton } from '@shared/ui';
import { dataOf } from '@shared/models/load-state';
import { detailsSections } from './account-sections';
import { AccountDetailStore } from './data-access/account-detail-store';
import { PoliciesStore } from './data-access/policies-store';
import { AccountHeader } from './ui/account-header';
import { AttentionCard } from './ui/attention-card';
import { Breadcrumb, type Crumb } from './ui/breadcrumb';
import { ComplianceList } from './ui/compliance-list';
import { DetailsNav } from './ui/details-nav';
import { MessageList } from './ui/message-list';
import { PoliciesTable } from './ui/policies-table';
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
    PoliciesTable,
    RouterOutlet,
    Button,
    Icon,
  ],
  templateUrl: './account-page.html',
})
export class AccountPage {
  /** From accountResolver, bound by withComponentInputBinding. */
  readonly account = input.required<Account>();
  protected readonly policies = inject(PoliciesStore);
  protected readonly detail = inject(AccountDetailStore);
  protected readonly roles = inject(RoleService);
  readonly #toasts = inject(ToastService);
  readonly #router = inject(Router);
  readonly #route = inject(ActivatedRoute);

  protected readonly sections = computed(() =>
    detailsSections(dataOf(this.detail.winnability()), this.account().compliance),
  );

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

  /** The form is a child route, so the dialog has a URL and survives a reload. */
  protected openPolicyForm(policyId?: number): void {
    const path = policyId === undefined ? ['policies', 'new'] : ['policies', policyId, 'edit'];
    void this.#router.navigate(path, { relativeTo: this.#route });
  }

  protected openDetails(id: string): void {
    if (id === 'winnability' || id.startsWith('factor-')) this.scrollTo('winnability');
    else if (id.startsWith('compliance-')) this.scrollTo('compliance');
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
