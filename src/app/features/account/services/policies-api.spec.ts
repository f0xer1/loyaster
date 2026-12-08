import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { PoliciesApi } from './policies-api';

describe('PoliciesApi', () => {
  it('loads the lines of business once and shares them', () => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    const api = TestBed.inject(PoliciesApi);
    const backend = TestBed.inject(HttpTestingController);
    const received: (readonly string[])[] = [];

    api.linesOfBusiness$.subscribe((lines) => received.push(lines));
    api.linesOfBusiness$.subscribe((lines) => received.push(lines));
    backend.expectOne('/api/linesOfBusiness?_sort=name').flush([
      { id: 1, name: 'Cyber Liability' },
      { id: 2, name: 'Property' },
    ]);

    expect(received).toEqual([
      ['Cyber Liability', 'Property'],
      ['Cyber Liability', 'Property'],
    ]);
    backend.verify();
  });
});
