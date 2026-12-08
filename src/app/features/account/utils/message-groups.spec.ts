import { type Message } from '@shared/models/message';
import { filterMessages, groupMessages } from './message-groups';

const message = (id: number, patch: Partial<Message>): Message =>
  ({
    id,
    subject: `Subject ${id}`,
    sender: 'Sarah Chen',
    body: 'Hello',
    state: 'read',
    attachments: [],
    replies: [],
    ...patch,
  }) as Message;

const messages = [
  message(1, { state: 'new', attachments: [{ name: 'a.pdf', size: 1 }] }),
  message(2, { state: 'responded', sender: 'Joshua Dunmire' }),
  message(3, { state: 'new', sender: 'Joshua Dunmire', body: 'Loss runs attached' }),
  message(4, { state: 'read' }),
];
const ids = (list: readonly Message[]) => list.map((m) => m.id);

describe('filterMessages', () => {
  it('matches the search term in subject, sender or body', () => {
    expect(ids(filterMessages(messages, ' loss RUNS ', []))).toEqual([3]);
    expect(ids(filterMessages(messages, 'joshua', []))).toEqual([2, 3]);
  });

  it('treats states as alternatives and attachments as a further condition', () => {
    expect(ids(filterMessages(messages, '', ['new', 'responded']))).toEqual([1, 2, 3]);
    expect(ids(filterMessages(messages, '', ['new', 'attachments']))).toEqual([1]);
    expect(ids(filterMessages(messages, '', ['attachments']))).toEqual([1]);
  });
});

describe('groupMessages', () => {
  it('puts new messages first and drops empty groups', () => {
    expect(groupMessages(messages, 'state').map((g) => [g.label, ids(g.messages)])).toEqual([
      ['New', [1, 3]],
      ['Earlier', [2, 4]],
    ]);
    expect(groupMessages([messages[1]], 'state').map((g) => g.label)).toEqual(['Earlier']);
  });

  it('groups by sender in alphabetical order, keeping the API order inside', () => {
    expect(groupMessages(messages, 'sender').map((g) => [g.label, ids(g.messages)])).toEqual([
      ['Joshua Dunmire', [2, 3]],
      ['Sarah Chen', [1, 4]],
    ]);
  });
});
