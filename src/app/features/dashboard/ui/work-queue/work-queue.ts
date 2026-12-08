import { Component, computed, input, output } from '@angular/core';
import { type LoadState } from '@shared/models/load-state';
import { type WorkItem, type WorkQueueTab } from '@shared/models/work-item';
import { type QueueTabView } from '@features/dashboard/data-access/work-queue-store';
import { QueueTabs } from '../queue-tabs/queue-tabs';
import { WorkQueueTable } from '../work-queue-table/work-queue-table';

@Component({
  selector: 'app-work-queue',
  imports: [QueueTabs, WorkQueueTable],
  host: { class: 'grid min-w-0 gap-5 xl:flex-1 xl:grid-rows-[auto_minmax(0,1fr)]' },
  templateUrl: './work-queue.html',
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
