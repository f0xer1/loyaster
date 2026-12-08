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
  TableSkeleton,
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
    TableSkeleton,
    StatusDot,
    Icon,
    IconButton,
    Menu,
    MenuItem,
  ],
  host: { class: 'block min-w-0 xl:flex xl:flex-1 xl:flex-col' },
  templateUrl: './work-queue-table.html',
})
export class WorkQueueTable {
  readonly state = input.required<LoadState<readonly WorkItem[]>>();
  readonly currentUser = input('');
  readonly caption = input.required<string>();
  readonly retry = output();

  protected readonly headers = ['Originator', 'Client/Line', 'Type', 'Status', 'Created'];
  protected readonly rows = computed(() => dataOf(this.state()));

  protected tone(status: WorkItemStatus): Tone {
    return STATUS_TONE[status];
  }
}
