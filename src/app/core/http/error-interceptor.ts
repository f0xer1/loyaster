import { type HttpInterceptorFn } from '@angular/common/http';
import { inject, isDevMode } from '@angular/core';
import { ToastService } from '@core/toast/toast-service';
import { catchError, throwError } from 'rxjs';
import { SILENT_ERROR } from './api-config';
import { toApiError } from './to-api-error';

/**
 * Single place where HTTP failures become user-facing messages. The error is mapped
 * to ApiError, shown as a toast (unless the request is marked SILENT_ERROR) and then
 * rethrown, so the caller can still move its state to "error" or roll back.
 */
export const errorInterceptor: HttpInterceptorFn = (req, next) => {
  const toasts = inject(ToastService);
  return next(req).pipe(
    catchError((error: unknown) => {
      const apiError = toApiError(error);
      if (isDevMode()) {
        console.error(`${req.method} ${req.urlWithParams} failed`, error);
      }
      if (!req.context.get(SILENT_ERROR)) {
        toasts.error(apiError.message);
      }
      return throwError(() => apiError);
    }),
  );
};
