import { HttpContextToken } from '@angular/common/http';
import { InjectionToken } from '@angular/core';

export const API_BASE_URL = new InjectionToken<string>('API_BASE_URL', {
  factory: () => '/api',
});

/** Skips the global error toast for callers that report the failure themselves. */
export const SILENT_ERROR = new HttpContextToken<boolean>(() => false);
