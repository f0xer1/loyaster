import { Component, computed, input, output } from '@angular/core';
import { RouterLink } from '@angular/router';
import { dataOf, type LoadState } from '@shared/models/load-state';
import { type Tone } from '@shared/models/tone';
import { type WorkItem, type WorkItemStatus } from '@shared/models/work-item';
import { ShortDatePipe } from '@shared/pipes/short-date-pipe';
import { Avatar, EmptyState, ErrorState, RowLink, Skeleton, StatusDot } from '@shared/ui';

const STATUS_TONE: Record<WorkItemStatus, Tone> = {
  New: 'info',
  'Pending Review': 'warning',
  Completed: 'success',
};

@Component({
  selector: 'app-work-queue-table',
  imports: [
    RouterLink,
    ShortDatePipe,
    Avatar,
    EmptyState,
    ErrorState,
    RowLink,
    Skeleton,
    StatusDot,
  ],
  host: { class: 'block min-w-0' },
  template: `
    @let current = state();
    @switch (current.status) {
      @case ('error') {
        <ui-error-state [error]="current.error" (retry)="retry.emit()" />
      }
      @default {
        @if (rows(); as items) {
          @if (items.length) {
            <div class="max-h-96 overflow-auto" [attr.aria-busy]="current.status === 'loading'">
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
