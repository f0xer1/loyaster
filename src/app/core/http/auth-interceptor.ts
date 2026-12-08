import { type HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { RoleService } from '@core/auth/role-service';
import { API_BASE_URL } from './api-config';

/**
 * Adds the mock bearer token for the current role. The token proves nothing: it only
 * lets the mock API reject writes from a viewer, the same way a real backend would.
 */
export const authInterceptor: HttpInterceptorFn = (req, next) => {
  if (!req.url.startsWith(inject(API_BASE_URL))) {
    return next(req);
  }
  const role = inject(RoleService).role();
  return next(req.clone({ setHeaders: { Authorization: `Bearer mock-${role}` } }));
};
