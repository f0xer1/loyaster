import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { dataOf } from '@shared/models/load-state';
import { type Message } from '@shared/models/message';
import { AccountDetailStore } from './account-detail-store';

const MESSAGE: Message = {
  id: 1,
  accountId: 103,
  subject: 'Policy Renewal',
  sender: 'Michael Roberts',
  sentAt: '2025-04-05T14:20:00Z',
  state: 'new',
  attachments: [],
  body: 'Hello Arthur',
  replies: [],
};

describe('AccountDetailStore replies', () => {
  let store: AccountDetailStore;
  let backend: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [AccountDetailStore, provideHttpClient(), provideHttpClientTesting()],
    });
    store = TestBed.inject(AccountDetailStore);
    backend = TestBed.inject(HttpTestingController);

    store.setAccount(103);
    // The block pipelines subscribe lazily, through the signals that read them.
    store.messages();
    store.winnability();
    store.recommendations();
    TestBed.tick();
    backend.expectOne((req) => req.url === '/api/messages').flush([MESSAGE]);
    backend
      .match(() => true)
      .forEach((req) => {
        req.flush(null);
      });
  });

  afterEach(() => {
    backend.verify();
  });

  it('replaces the message with the server copy after a reply', () => {
    store.startReply(1);
    store.sendReply(MESSAGE, 'Thanks');
    expect(store.reply()?.status).toBe('sending');

    const request = backend.expectOne('/api/messages/1/replies');
    expect(request.request.body).toEqual({ body: 'Thanks' });
    const reply = { id: 1, author: 'Arthur Reed', body: 'Thanks', sentAt: '2025-04-06T08:00:00Z' };
    request.flush({ ...MESSAGE, state: 'responded', replies: [reply] });

    expect(store.reply()).toBeNull();
    expect(dataOf(store.messages())?.[0]).toMatchObject({ state: 'responded', replies: [reply] });
    expect(store.newMessages()).toBe(0);
  });

  it('keeps the draft open with the reason when sending fails', () => {
    store.startReply(1);
    store.sendReply(MESSAGE, 'Thanks');
    backend
      .expectOne('/api/messages/1/replies')
      .flush(null, { status: 500, statusText: 'Server Error' });

    expect(store.reply()).toMatchObject({ messageId: 1, status: 'error' });
    expect(dataOf(store.messages())?.[0]?.state).toBe('new');
  });
});
