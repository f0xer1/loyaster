import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { type LineOfBusiness } from '@shared/models/line-of-business';
import { PoliciesApi } from './policies-api';

describe('PoliciesApi', () => {
  it('loads the lines of business once and shares them', () => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    const api = TestBed.inject(PoliciesApi);
    const backend = TestBed.inject(HttpTestingController);
    const lines: LineOfBusiness[] = [
      { id: 1, name: 'Cyber Liability', icon: 'shield-check', accent: 'muted' },
      { id: 2, name: 'Property', icon: 'property', accent: 'warning' },
    ];
    const received: (readonly LineOfBusiness[])[] = [];

    api.linesOfBusiness$.subscribe((value) => received.push(value));
    api.linesOfBusiness$.subscribe((value) => received.push(value));
    backend.expectOne('/api/linesOfBusiness?_sort=name').flush(lines);

    expect(received).toEqual([lines, lines]);
    backend.verify();
  });
});
