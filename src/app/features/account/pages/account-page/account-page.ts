import { Dialog } from '@angular/cdk/dialog';
import { ViewportScroller } from '@angular/common';
import { Component, computed, inject, input } from '@angular/core';
import { ActivatedRoute, Router, RouterOutlet } from '@angular/router';
import { RoleService } from '@core/auth/role-service';
import { QueryMemory } from '@core/navigation/query-memory';
import { queryState } from '@core/navigation/query-state';
import { toSection } from '@core/navigation/section-link';
import { ToastService } from '@core/toast/toast-service';
import { type Account } from '@shared/models/account';
import { Badge, Button, Card, Icon, PageSection } from '@shared/ui';
import { scrollBehavior } from '@shared/utils/motion';
import { textParam } from '@shared/utils/query-codec';
import { detailsSections } from '@features/account/utils/account-sections';
import { PoliciesPanel } from '@features/account/components/policies-panel/policies-panel';
import { type HistoryMetric, metricHistory } from '@features/account/utils/metric-history';
import { MetricHistoryDialog } from '@features/account/dialogs/metric-history-dialog/metric-history-dialog';
import { METRIC_HISTORY_TITLE_ID } from '@features/account/dialogs/metric-history-dialog/metric-history-dialog.constants';
import { AccountDetailStore } from '@features/account/store/account-detail-store';
import { PoliciesStore } from '@features/account/store/policies-store';
import { AccountHeader } from '@features/account/components/account-header/account-header';
import { AttentionCard } from '@features/account/components/attention-card/attention-card';
import { Breadcrumb } from '@features/account/components/breadcrumb/breadcrumb';
import { type Crumb } from '@features/account/components/breadcrumb/breadcrumb.model';
import { ComplianceList } from '@features/account/components/compliance-list/compliance-list';
import { DetailsNav } from '@features/account/components/details-nav/details-nav';
import { MESSAGE_FILTER_PARAM, MESSAGE_GROUP_PARAM } from '@features/account/utils/message-groups';
import { POLICY_FILTER_PARAM, POLICY_GROUP_PARAM } from '@features/account/utils/policy-view';
import { MessageList } from '@features/account/components/message-list/message-list';
import { MessageListSkeleton } from '@features/account/components/message-list-skeleton/message-list-skeleton';
import { MetricCards } from '@features/account/components/metric-cards/metric-cards';
import { PolicyCards } from '@features/account/components/policy-cards/policy-cards';
import { Recommendations } from '@features/account/components/recommendations/recommendations';
import { StatusStepper } from '@features/account/components/status-stepper/status-stepper';
import { WinnabilityPanel } from '@features/account/components/winnability-panel/winnability-panel';

@Component({
  selector: 'app-account-page',
  imports: [
    Breadcrumb,
    Badge,
    Card,
    PageSection,
    MessageListSkeleton,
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

  // Communication is presentational; its search, filters and grouping live in the URL.
  protected readonly policyTerm = queryState('policyQ', textParam);
  protected readonly policyFilters = queryState('policyFilter', POLICY_FILTER_PARAM);
  protected readonly policyGroupBy = queryState('policyGroup', POLICY_GROUP_PARAM);
  protected readonly messageTerm = queryState('messageQ', textParam);
  protected readonly messageFilters = queryState('messageFilter', MESSAGE_FILTER_PARAM);
  protected readonly messageGroupBy = queryState('messageGroup', MESSAGE_GROUP_PARAM);

  protected readonly crumbs = computed<Crumb[]>(() => {
    const queryParams = this.#queryMemory.forPath('/dashboard');
    return [
      { label: 'Dashboard', link: '/dashboard', queryParams },
      { label: 'Accounts', link: '/dashboard', queryParams, ...toSection('my-accounts') },
      { label: this.account().name },
    ];
  });

  // Child route, so the dialog has a URL and survives a reload.
  protected openPolicyForm(policyId?: number): void {
    const path = policyId === undefined ? ['policies', 'new'] : ['policies', policyId, 'edit'];
    // Dialog opens over the page, so keep its scroll position and panel query.
    void this.#router.navigate(path, {
      relativeTo: this.#route,
      queryParamsHandling: 'preserve',
      scroll: 'manual',
    });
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

  // Router's anchor scroller: stops below the sticky header and moves focus.
  protected scrollTo(id: string): void {
    this.#scroller.scrollToAnchor(id, { behavior: scrollBehavior() });
  }
}
