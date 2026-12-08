import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { AccountsStore } from './accounts-store';

describe('AccountsStore', () => {
  let store: AccountsStore;
  let backend: HttpTestingController;
  let router: Router;

  beforeEach(async () => {
    TestBed.configureTestingModule({
      providers: [
        provideRouter([{ path: '**', children: [] }]),
        provideHttpClient(),
        provideHttpClientTesting(),
        AccountsStore,
      ],
    });
    router = TestBed.inject(Router);
    backend = TestBed.inject(HttpTestingController);
    await router.navigateByUrl('/dashboard');
    store = TestBed.inject(AccountsStore);
    // toSignal subscribes lazily on first read.
    store.state();
  });

  afterEach(() => {
    backend.verify();
  });

  it('cancels the previous request when the query changes', async () => {
    const first = backend.expectOne((req) => req.url === '/api/accounts');
    expect(store.state().status).toBe('loading');

    await router.navigateByUrl('/dashboard?q=marine');

    expect(first.cancelled).toBe(true);
    const second = backend.expectOne((req) => req.params.get('q') === 'marine');
    second.flush([{ id: 103, name: 'Maritime Logistics Corp' }], {
      headers: { 'X-Total-Count': '1' },
    });

    expect(store.state()).toEqual({
      status: 'success',
      data: { items: [{ id: 103, name: 'Maritime Logistics Corp' }], total: 1 },
    });
    expect(store.rangeLabel()).toBe('1–1 of 1');
  });

  it('writes query changes to the URL and resets the page', async () => {
    backend.expectOne((req) => req.url === '/api/accounts').flush([]);
    await router.navigateByUrl('/dashboard?tab=pending&page=3');
    backend.expectOne((req) => req.params.get('_page') === '3').flush([]);

    store.patchQuery({ status: ['Under review'] });
    await new Promise((resolve) => setTimeout(resolve));

    expect(router.url).toBe('/dashboard?tab=pending&status=Under%20review');
    backend.expectOne((req) => req.params.get('status') === 'Under review').flush([]);
  });

  it('moves a page past the end to the last page', async () => {
    backend.expectOne((req) => req.url === '/api/accounts').flush([]);
    await router.navigateByUrl('/dashboard?page=9&size=7');
    backend
      .expectOne((req) => req.params.get('_page') === '9')
      .flush([], { headers: { 'X-Total-Count': '26' } });
    TestBed.tick();
    await new Promise((resolve) => setTimeout(resolve));

    expect(router.url).toBe('/dashboard?page=3');
    backend.expectOne((req) => req.params.get('_page') === '3').flush([]);
  });
});
