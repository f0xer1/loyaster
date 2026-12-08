import { type Tone } from '@shared/models/tone';
import { type WorkItemStatus } from '@shared/models/work-item';

export const STATUS_TONE: Record<WorkItemStatus, Tone> = {
  New: 'info',
  'Pending Review': 'warning',
  Completed: 'success',
};
