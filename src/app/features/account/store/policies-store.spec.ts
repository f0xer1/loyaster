import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { ToastService } from '@core/toast/toast-service';
import { type Policy, type PolicyDraft } from '@shared/models/policy';
import { PoliciesStore } from './policies-store';
import { computeTotals } from '../utils/policy-math';

const EXISTING: Policy = {
  id: 5001,
  accountId: 103,
  policyNo: '17030212',
  lob: 'Marine Cargo',
  status: 'Active',
  effective: '2026-06-30',
  expiration: '2027-06-30',
  expiringTech: 587_500,
  expiringPremium: 605_000,
  renewalToTech: 610_000,
  renewalTech: 620_000,
  premium: 625_000,
  lossRatio: 22,
};

const DRAFT: PolicyDraft = {
  accountId: 103,
  policyNo: 'FAIL-0001',
  lob: 'Property',
  status: 'Pending',
  effective: null,
  expiration: null,
  expiringTech: 0,
  expiringPremium: 0,
  renewalToTech: 90_000,
  renewalTech: 95_000,
  premium: 100_000,
  lossRatio: null,
};

describe('PoliciesStore', () => {
  let store: PoliciesStore;
  let backend: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting(), PoliciesStore],
    });
    store = TestBed.inject(PoliciesStore);
    backend = TestBed.inject(HttpTestingController);
    store.load(103);
    backend.expectOne((req) => req.url === '/api/policies').flush([EXISTING]);
  });

  afterEach(() => {
    backend.verify();
  });

  it('adds optimistically and rolls back on failure', () => {
    let failed = false;
    store.save(DRAFT).subscribe({ error: () => (failed = true) });

    // Before the server answers: the row is there, marked pending, and totals include it.
    expect(store.rows().map((row) => [row.policyNo, row.pending])).toEqual([
      ['17030212', false],
      ['FAIL-0001', true],
    ]);
    expect(computeTotals(store.rows()).premium).toBe(725_000);
    expect(store.saving()).toBe(true);

    backend
      .expectOne({ method: 'POST', url: '/api/policies' })
      .flush({ code: 'SIMULATED_FAILURE' }, { status: 500, statusText: 'Server Error' });

    expect(failed).toBe(true);
    expect(store.rows().map((row) => row.policyNo)).toEqual(['17030212']);
    expect(computeTotals(store.rows()).premium).toBe(625_000);
    expect(store.saving()).toBe(false);
    expect(TestBed.inject(ToastService).toasts()[0]?.tone).toBe('error');
  });

  it('replaces the temporary row with the saved policy', () => {
    store.save({ ...DRAFT, policyNo: 'PL-2026-0042' }).subscribe();
    backend
      .expectOne({ method: 'POST', url: '/api/policies' })
      .flush({ ...DRAFT, policyNo: 'PL-2026-0042', id: 5054 });

    expect(store.rows().map((row) => [row.id, row.pending])).toEqual([
      [5001, false],
      [5054, false],
    ]);
    expect(store.highlightId()).toBe(5054);
  });

  it('restores the original row when an edit fails', () => {
    store.save({ ...EXISTING, premium: 1 }, EXISTING.id).subscribe({ error: () => undefined });
    expect(computeTotals(store.rows()).premium).toBe(1);

    backend
      .expectOne({ method: 'PATCH', url: '/api/policies/5001' })
      .flush({}, { status: 409, statusText: 'Conflict' });

    expect(store.rows()[0]).toMatchObject({ premium: 625_000, pending: false });
  });
});
