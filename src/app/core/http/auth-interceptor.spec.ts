import { HttpClient, provideHttpClient, withInterceptors } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { RoleService } from '@core/auth/role-service';
import { authInterceptor } from './auth-interceptor';

describe('authInterceptor', () => {
  let http: HttpClient;
  let backend: HttpTestingController;

  beforeEach(() => {
    localStorage.clear();
    TestBed.configureTestingModule({
      providers: [
        provideHttpClient(withInterceptors([authInterceptor])),
        provideHttpClientTesting(),
      ],
    });
    http = TestBed.inject(HttpClient);
    backend = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    backend.verify();
  });

  it('adds the mock bearer token for the current role', () => {
    http.get('/api/accounts').subscribe();
    expect(backend.expectOne('/api/accounts').request.headers.get('Authorization')).toBe(
      'Bearer mock-underwriter',
    );

    TestBed.inject(RoleService).setRole('viewer');

    http.get('/api/accounts').subscribe();
    expect(backend.expectOne('/api/accounts').request.headers.get('Authorization')).toBe(
      'Bearer mock-viewer',
    );
  });

  it('leaves requests outside the API untouched', () => {
    http.get('/assets/config.json').subscribe();
    expect(backend.expectOne('/assets/config.json').request.headers.has('Authorization')).toBe(
      false,
    );
  });
});
