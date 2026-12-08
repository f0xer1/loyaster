import { HttpContextToken } from '@angular/common/http';
import { InjectionToken } from '@angular/core';

/** Base URL of the mock API. Same origin everywhere: a dev proxy locally, a function on Vercel. */
export const API_BASE_URL = new InjectionToken<string>('API_BASE_URL', {
  factory: () => '/api',
});

/**
 * Set on a request whose caller reports the failure itself (for example the policy
 * form shows its own message after a rollback), so the global toast is skipped.
 */
export const SILENT_ERROR = new HttpContextToken<boolean>(() => false);
