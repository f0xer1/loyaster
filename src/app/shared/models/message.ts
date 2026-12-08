import { type IsoDateTime } from './account';

export type MessageState = 'new' | 'responded' | 'read';

export interface Message {
  readonly id: number;
  readonly accountId: number;
  readonly subject: string;
  readonly sender: string;
  readonly sentAt: IsoDateTime;
  readonly state: MessageState;
  readonly attachments: number;
  readonly body: string;
}
