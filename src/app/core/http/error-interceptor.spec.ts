import { HttpClient, HttpContext, provideHttpClient, withInterceptors } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { ToastService } from '@core/toast/toast-service';
import { type ApiError } from '@shared/models/api-error';
import { SILENT_ERROR } from './api-config';
import { errorInterceptor } from './error-interceptor';

describe('errorInterceptor', () => {
  let http: HttpClient;
  let backend: HttpTestingController;
  let toasts: ToastService;

  beforeEach(() => {
    vi.spyOn(console, 'error').mockImplementation(() => undefined);
    TestBed.configureTestingModule({
      providers: [
        provideHttpClient(withInterceptors([errorInterceptor])),
        provideHttpClientTesting(),
      ],
    });
    http = TestBed.inject(HttpClient);
    backend = TestBed.inject(HttpTestingController);
    toasts = TestBed.inject(ToastService);
  });

  function request(context?: HttpContext): () => ApiError | undefined {
    let failure: ApiError | undefined;
    http.get('/api/policies', context ? { context } : {}).subscribe({
      error: (error: ApiError) => (failure = error),
    });
    return () => failure;
  }

  it('maps a server error to ApiError, rethrows it and shows a toast', () => {
    const failure = request();
    backend
      .expectOne('/api/policies')
      .flush({ code: 'SIMULATED_FAILURE' }, { status: 500, statusText: 'Server Error' });

    expect(failure()).toEqual({
      kind: 'server',
      status: 500,
      code: 'SIMULATED_FAILURE',
      message: 'Something went wrong on our side. Please try again.',
    });
    expect(toasts.toasts().map((toast) => toast.tone)).toEqual(['error']);
  });

  it('reports a lost connection as a network error', () => {
    const failure = request();
    backend.expectOne('/api/policies').error(new ProgressEvent('error'));

    expect(failure()?.kind).toBe('network');
  });

  it('skips the toast for requests marked SILENT_ERROR', () => {
    const failure = request(new HttpContext().set(SILENT_ERROR, true));
    backend
      .expectOne('/api/policies')
      .flush(
        { code: 'POLICY_NO_TAKEN', message: 'Policy number already exists.' },
        { status: 409, statusText: 'Conflict' },
      );

    expect(failure()).toMatchObject({ kind: 'conflict', message: 'Policy number already exists.' });
    expect(toasts.toasts()).toEqual([]);
  });
});
