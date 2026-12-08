import { Dialog } from '@angular/cdk/dialog';
import { ViewportScroller } from '@angular/common';
import { Component, computed, effect, inject, input } from '@angular/core';
import { ActivatedRoute, Router, RouterOutlet } from '@angular/router';
import { RoleService } from '@core/auth/role-service';
import { QueryMemory } from '@core/navigation/query-memory';
import { ToastService } from '@core/toast/toast-service';
import { type Account } from '@shared/models/account';
import { Badge, Button, Card, Icon, PageSection, Skeleton } from '@shared/ui';
import { scrollBehavior } from '@shared/utils/motion';
import { detailsSections } from './account-sections';
import { PoliciesPanel } from './policies-panel/policies-panel';
import { type HistoryMetric, metricHistory } from './metric-history/metric-history';
import {
  METRIC_HISTORY_TITLE_ID,
  MetricHistoryDialog,
} from './metric-history/metric-history-dialog';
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
    PoliciesPanel,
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
  readonly #scroller = inject(ViewportScroller);
  readonly #queryMemory = inject(QueryMemory);
  readonly #dialog = inject(Dialog);

  protected readonly sections = computed(() => detailsSections(this.account()));

  /** Both lead back to the dashboard as it was left: same filters, sort and page. */
  protected readonly crumbs = computed<Crumb[]>(() => {
    const queryParams = this.#queryMemory.forPath('/dashboard');
    return [
      { label: 'Dashboard', link: '/dashboard', queryParams },
      { label: 'Accounts', link: '/dashboard', queryParams, fragment: 'my-accounts' },
      { label: this.account().name },
    ];
  });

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
    // The dialog opens over the page, so the page keeps its scroll position.
    void this.#router.navigate(path, { relativeTo: this.#route, scroll: 'manual' });
  }

  protected openDetails(id: string): void {
    if (id === 'winnability') this.scrollTo('winnability');
    else if (id.startsWith('risk-')) this.notInDemo('Risk details');
    else if (id.startsWith('document-')) this.notInDemo('Opening documents');
    else this.notInDemo('This section');
  }

  protected notInDemo(what: string): void {
    this.#toasts.info(`${what} is not part of this demo.`);
  }

  protected openHistory(metric: HistoryMetric): void {
    this.#dialog.open(MetricHistoryDialog, {
      data: metricHistory(this.account(), metric),
      ariaLabelledBy: METRIC_HISTORY_TITLE_ID,
      ariaModal: true,
      autoFocus: 'first-heading',
      restoreFocus: true,
      backdropClass: 'app-dialog-backdrop',
    });
  }

  /** Same scroller as the router's anchor scrolling: stops below the sticky header and moves focus. */
  protected scrollTo(id: string): void {
    this.#scroller.scrollToAnchor(id, { behavior: scrollBehavior() });
  }
}
