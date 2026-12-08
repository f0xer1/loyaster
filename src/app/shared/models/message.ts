import { type IsoDateTime } from './account';

export type MessageState = 'new' | 'responded' | 'read';

export interface Attachment {
  readonly name: string;
  /** Bytes. */
  readonly size: number;
}

export interface MessageReply {
  readonly id: number;
  readonly author: string;
  readonly body: string;
  readonly sentAt: IsoDateTime;
}

export interface Message {
  readonly id: number;
  readonly accountId: number;
  readonly subject: string;
  readonly sender: string;
  readonly sentAt: IsoDateTime;
  readonly state: MessageState;
  readonly attachments: readonly Attachment[];
  readonly body: string;
  readonly replies: readonly MessageReply[];
}
