import { type MessageState } from '@shared/models/message';
import { type BadgeTone } from '@shared/ui';

export const STATE_BADGE: Record<MessageState, { label: string; tone: BadgeTone } | null> = {
  new: { label: 'New', tone: 'strong' },
  responded: { label: 'Responded', tone: 'strong' },
  read: null,
};
