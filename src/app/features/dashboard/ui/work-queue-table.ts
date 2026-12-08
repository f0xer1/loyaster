import { CdkMenuTrigger } from '@angular/cdk/menu';
import { Component, computed, input, output } from '@angular/core';
import { RouterLink } from '@angular/router';
import { dataOf, type LoadState } from '@shared/models/load-state';
import { type Tone } from '@shared/models/tone';
import { type WorkItem, type WorkItemStatus } from '@shared/models/work-item';
import { ShortDatePipe } from '@shared/pipes/short-date-pipe';
import {
  Avatar,
  EmptyState,
  ErrorState,
  Icon,
  IconButton,
  Menu,
  MenuItem,
  RowLink,
  Skeleton,
  StatusDot,
} from '@shared/ui';

const STATUS_TONE: Record<WorkItemStatus, Tone> = {
  New: 'info',
  'Pending Review': 'warning',
  Completed: 'success',
};

@Component({
  selector: 'app-work-queue-table',
  imports: [
    CdkMenuTrigger,
    RouterLink,
    ShortDatePipe,
    Avatar,
    EmptyState,
    ErrorState,
    RowLink,
    Skeleton,
    StatusDot,
    Icon,
    IconButton,
    Menu,
    MenuItem,
  ],
  host: { class: 'block min-w-0 xl:flex xl:flex-1 xl:flex-col' },
  template: `
    @let current = state();
    @switch (current.status) {
      @case ('error') {
        <ui-error-state [error]="current.error" (retry)="retry.emit()" />
      }
      @default {
        @if (rows(); as items) {
          @if (items.length) {
            <!-- On wide screens the card is as tall as its neighbours: the list fills it and
                 scrolls (contain-size keeps the list from making the row taller). -->
            <div
              class="max-h-96 overflow-auto xl:max-h-none xl:flex-1 xl:contain-size"
              [attr.aria-busy]="current.status === 'loading'"
            >
              <table class="w-full border-collapse whitespace-nowrap">
                <caption class="sr-only">
                  {{
                    caption()
                  }}
                </caption>
                <thead>
                  <tr>
                    @for (header of headers; track header) {
                      <th
                        scope="col"
                        class="sticky top-0 bg-surface px-3 py-2 text-left text-2xs font-medium tracking-wide text-fg-muted uppercase shadow-[inset_0_-1px_0_var(--color-line)]"
                      >
                        {{ header }}
                      </th>
                    }
                    <th
                      scope="col"
                      class="sticky top-0 bg-surface px-3 py-2 shadow-[inset_0_-1px_0_var(--color-line)]"
                    >
                      <span class="sr-only">Actions</span>
                    </th>
                  </tr>
                </thead>
                <tbody>
                  @for (item of items; track item.id) {
                    <tr uiRowLink class="hover:bg-row-hover focus-within:bg-row-hover">
                      <td class="h-12 border-b border-line px-3">
                        <span class="flex items-center gap-2">
                          <ui-avatar
                            [name]="item.originator === 'Me' ? currentUser() : item.originator"
                          />
                          {{ item.originator }}
                        </span>
                      </td>
                      <td class="h-12 border-b border-line px-3">
                        <span class="grid leading-tight">
                          @if (item.accountId; as accountId) {
                            <a
                              [routerLink]="['/accounts', accountId]"
                              class="text-fg hover:text-link"
                            >
                              {{ item.client }}
                            </a>
                          } @else {
                            {{ item.client }}
                          }
                          <span class="text-xs text-fg-muted">{{ item.line }}</span>
                        </span>
                      </td>
                      <td class="h-12 border-b border-line px-3">{{ item.type }}</td>
                      <td class="h-12 border-b border-line px-3">
                        <ui-status-dot [tone]="tone(item.status)">{{ item.status }}</ui-status-dot>
                      </td>
                      <td class="h-12 border-b border-line px-3 tabular">
                        {{ item.created | shortDate }}
                      </td>
                      <td class="h-12 border-b border-line px-2 text-right">
                        @if (item.accountId; as accountId) {
                          <button
                            type="button"
                            uiIconButton
                            [cdkMenuTriggerFor]="itemMenu"
                            [attr.aria-label]="'Actions for ' + item.client + ', ' + item.type"
                          >
                            <ui-icon name="more" />
                          </button>
                          <ng-template #itemMenu>
                            <div uiMenu>
                              <a uiMenuItem [routerLink]="['/accounts', accountId]">
                                <ui-icon name="eye" [size]="14" /> Open account
                              </a>
                              <a
                                uiMenuItem
                                [routerLink]="['/accounts', accountId, 'policies', 'new']"
                              >
                                <ui-icon name="plus" [size]="14" /> Add policy
                              </a>
                            </div>
                          </ng-template>
                        }
                      </td>
                    </tr>
                  }
                </tbody>
              </table>
            </div>
          } @else {
            <ui-empty-state title="Nothing in this queue" icon="check" />
          }
        } @else {
          <ui-skeleton [rows]="5" />
        }
      }
    }
  `,
})
export class WorkQueueTable {
  readonly state = input.required<LoadState<readonly WorkItem[]>>();
  /** Shown as the avatar for items whose originator is "Me". */
  readonly currentUser = input('');
  readonly caption = input.required<string>();
  readonly retry = output();

  protected readonly headers = ['Originator', 'Client/Line', 'Type', 'Status', 'Created'];
  protected readonly rows = computed(() => dataOf(this.state()));

  protected tone(status: WorkItemStatus): Tone {
    return STATUS_TONE[status];
  }
}
