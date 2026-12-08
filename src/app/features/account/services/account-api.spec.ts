import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { type Account } from '@shared/models/account';
import { AccountApi } from './account-api';

describe('AccountApi', () => {
  let api: AccountApi;
  let backend: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    api = TestBed.inject(AccountApi);
    backend = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    backend.verify();
  });

  it('shares one request between subscribers and refetches after invalidate', () => {
    const names: string[] = [];
    api.detail(103).subscribe((account) => names.push(account.name));
    api.detail(103).subscribe((account) => names.push(account.name));

    backend.expectOne('/api/accounts/103').flush({ id: 103, name: 'Maritime' });
    expect(names).toEqual(['Maritime', 'Maritime']);

    // A late subscriber gets the cached value without a request.
    api.detail(103).subscribe((account) => names.push(account.name));
    backend.expectNone('/api/accounts/103');
    expect(names).toHaveLength(3);

    api.invalidate(103);
    api.detail(103).subscribe();
    backend.expectOne('/api/accounts/103').flush({ id: 103, name: 'Maritime' });
  });

  it('does not cache a failed request', () => {
    api.detail(999).subscribe({ error: () => undefined });
    backend.expectOne('/api/accounts/999').flush({}, { status: 404, statusText: 'Not Found' });

    let account: Account | undefined;
    api.detail(999).subscribe((value) => (account = value));
    backend.expectOne('/api/accounts/999').flush({ id: 999 });
    expect(account?.id).toBe(999);
  });
});
