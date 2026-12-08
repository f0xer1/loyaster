import { type HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { RoleService } from '@core/auth/role-service';
import { API_BASE_URL } from './api-config';

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  if (!req.url.startsWith(inject(API_BASE_URL))) {
    return next(req);
  }
  const role = inject(RoleService).role();
  return next(req.clone({ setHeaders: { Authorization: `Bearer mock-${role}` } }));
};
