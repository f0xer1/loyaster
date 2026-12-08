import { Component, computed, input, output } from '@angular/core';
import { type LoadState } from '@shared/models/load-state';
import { type WorkItem, type WorkQueueTab } from '@shared/models/work-item';
import { type QueueTabView } from '../data-access/work-queue-store';
import { QueueTabs } from './queue-tabs';
import { WorkQueueTable } from './work-queue-table';

/** Tabs plus the tab panel with the table; keeps the tab/panel ids wired together. */
@Component({
  selector: 'app-work-queue',
  imports: [QueueTabs, WorkQueueTable],
  host: { class: 'grid min-w-0 gap-5 xl:flex-1 xl:grid-rows-[auto_minmax(0,1fr)]' },
  template: `
    <app-queue-tabs
      #tabList
      label="Work queue views"
      panelId="work-queue-panel"
      [tabs]="tabs()"
      [selected]="selected()"
      (selectedChange)="selectedChange.emit($event)"
    />
    <div
      id="work-queue-panel"
      class="min-w-0 xl:flex xl:flex-col"
      role="tabpanel"
      tabindex="0"
      [attr.aria-labelledby]="tabList.tabId(selected())"
    >
      <app-work-queue-table
        [state]="state()"
        [currentUser]="currentUser()"
        [caption]="caption()"
        (retry)="retry.emit()"
      />
    </div>
  `,
})
export class WorkQueue {
  readonly tabs = input.required<readonly QueueTabView[]>();
  readonly selected = input.required<WorkQueueTab>();
  readonly state = input.required<LoadState<readonly WorkItem[]>>();
  readonly currentUser = input('');
  readonly selectedChange = output<WorkQueueTab>();
  readonly retry = output();

  protected readonly caption = computed(() => {
    const tab = this.tabs().find((item) => item.id === this.selected());
    return tab ? `Work queue: ${tab.label}` : 'Work queue';
  });
}
