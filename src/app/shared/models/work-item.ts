import { type IsoDate } from './account';

export type WorkQueueTab = 'assigned' | 'pending' | 'referrals';
export type WorkItemStatus = 'New' | 'Pending Review' | 'Completed';

export const WORK_QUEUE_TABS: readonly { readonly id: WorkQueueTab; readonly label: string }[] = [
  { id: 'assigned', label: 'Assigned to me' },
  { id: 'pending', label: 'Pending Review' },
  { id: 'referrals', label: 'Referrals' },
];

export interface WorkItem {
  readonly id: number;
  readonly queue: WorkQueueTab;
  readonly originator: string;
  readonly client: string;
  readonly accountId: number | null;
  readonly line: string;
  readonly type: string;
  readonly status: WorkItemStatus;
  readonly created: IsoDate;
}
