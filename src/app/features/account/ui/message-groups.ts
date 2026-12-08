import { type Message, type MessageState } from '@shared/models/message';
import { type ChoiceGroup } from '@shared/ui';

export type MessageGroupBy = 'state' | 'sender' | 'none';
/** A message state, or "attachments" for messages that carry files. */
export type MessageFilterValue = MessageState | 'attachments';

export interface MessageGroup {
  readonly id: string;
  readonly label: string;
  readonly messages: readonly Message[];
}

export const MESSAGE_FILTERS: readonly ChoiceGroup<MessageFilterValue>[] = [
  {
    label: 'State',
    choices: [
      { value: 'new', label: 'New' },
      { value: 'responded', label: 'Responded' },
      { value: 'read', label: 'Read' },
    ],
  },
  { label: 'Content', choices: [{ value: 'attachments', label: 'With attachments' }] },
];

export const MESSAGE_GROUPINGS: readonly ChoiceGroup<MessageGroupBy>[] = [
  {
    label: 'Group by',
    choices: [
      { value: 'state', label: 'New first' },
      { value: 'sender', label: 'Sender' },
      { value: 'none', label: 'None' },
    ],
  },
];

/**
 * Text search over subject, sender and body, then the filters: states are alternatives
 * (any of them), "attachments" narrows further.
 */
export function filterMessages(
  messages: readonly Message[],
  term: string,
  filters: readonly MessageFilterValue[],
): readonly Message[] {
  const needle = term.trim().toLowerCase();
  const states = filters.filter((value) => value !== 'attachments');
  const withAttachments = filters.includes('attachments');
  return messages.filter(
    (message) =>
      (!needle ||
        [message.subject, message.sender, message.body].some((text) =>
          text.toLowerCase().includes(needle),
        )) &&
      (states.length === 0 || states.includes(message.state)) &&
      (!withAttachments || message.attachments.length > 0),
  );
}

/** Groups keep the API order inside; empty groups are left out. */
export function groupMessages(
  messages: readonly Message[],
  groupBy: MessageGroupBy,
): readonly MessageGroup[] {
  let groups: MessageGroup[];
  switch (groupBy) {
    case 'state':
      groups = [
        { id: 'new', label: 'New', messages: messages.filter((m) => m.state === 'new') },
        { id: 'earlier', label: 'Earlier', messages: messages.filter((m) => m.state !== 'new') },
      ];
      break;
    case 'sender': {
      const senders = [...new Set(messages.map((m) => m.sender))].sort((a, b) =>
        a.localeCompare(b),
      );
      groups = senders.map((sender) => ({
        id: `sender-${sender}`,
        label: sender,
        messages: messages.filter((m) => m.sender === sender),
      }));
      break;
    }
    case 'none':
      groups = [{ id: 'all', label: 'All messages', messages }];
      break;
  }
  return groups.filter((group) => group.messages.length > 0);
}
