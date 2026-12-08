import { Component, signal } from '@angular/core';
import { type ApiError } from '@shared/models/api-error';
import {
  Avatar,
  Badge,
  Bar,
  Button,
  Card,
  EmptyState,
  ErrorState,
  Icon,
  IconButton,
  Skeleton,
  StatusDot,
  WinnabilityBadge,
} from '@shared/ui';

// Temporary review page for the shared atoms. Removed before release (T29).
@Component({
  selector: 'app-kit-page',
  imports: [
    Avatar,
    Badge,
    Bar,
    Button,
    Card,
    EmptyState,
    ErrorState,
    Icon,
    IconButton,
    Skeleton,
    StatusDot,
    WinnabilityBadge,
  ],
  template: `
    <h1 class="mb-6 text-xl font-semibold">UI kit</h1>
    <div class="grid gap-4 md:grid-cols-2">
      <ui-card heading="Buttons">
        <button type="button" uiButton variant="outline" size="sm" cardActions>Action</button>
        <div class="flex flex-wrap items-center gap-2">
          <button type="button" uiButton>Primary</button>
          <button type="button" uiButton variant="outline">Outline</button>
          <button type="button" uiButton variant="ghost">Ghost</button>
          <button type="button" uiButton variant="success">Apply</button>
          <button type="button" uiButton disabled>Disabled</button>
          <button type="button" uiButton size="sm">
            <ui-icon name="plus" [size]="14" /> Small
          </button>
          <button type="button" uiIconButton aria-label="More actions">
            <ui-icon name="more" />
          </button>
        </div>
      </ui-card>
      <ui-card heading="Badges and statuses">
        <div class="flex flex-wrap items-center gap-3">
          <ui-badge tone="success">32%</ui-badge>
          <ui-badge tone="warning">45%</ui-badge>
          <ui-badge tone="danger">72%</ui-badge>
          <ui-badge>NEW</ui-badge>
          <ui-badge tone="outline">Marine Cargo</ui-badge>
          <ui-badge tone="strong">3 files</ui-badge>
          <ui-status-dot tone="success">Active</ui-status-dot>
          <ui-status-dot tone="warning">Under review</ui-status-dot>
          <ui-winnability-badge level="Strong" />
          <ui-winnability-badge level="Weak" [showLabel]="false" />
          <ui-avatar name="Arthur Reed" />
          <ui-avatar name="Kate Johnson" size="md" />
        </div>
      </ui-card>
      <ui-card heading="Bars" tone="attention">
        <div class="grid gap-3">
          <ui-bar [value]="71" label="Marine Cargo, 71% of premium">71%</ui-bar>
          <ui-bar [value]="45" tone="warning" label="Loss ratio 45%">45%</ui-bar>
          <ui-bar [value]="88" tone="success" [thin]="true" label="Retention 88%" />
        </div>
      </ui-card>
      <ui-card heading="States" tone="highlight">
        <button
          type="button"
          uiButton
          variant="ghost"
          size="sm"
          cardActions
          (click)="loading.set(!loading())"
        >
          Toggle
        </button>
        @if (loading()) {
          <ui-skeleton [rows]="3" />
        } @else {
          <ui-empty-state
            title="No accounts match"
            message="Try another search or reset the filters."
          />
        }
        <ui-error-state [error]="error" />
      </ui-card>
    </div>
  `,
})
export class KitPage {
  protected readonly loading = signal(true);
  protected readonly error: ApiError = {
    kind: 'server',
    status: 500,
    message: 'Something went wrong on our side. Please try again.',
  };
}
