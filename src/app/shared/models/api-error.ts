/**
 * Error shape every API call fails with. Produced by the error interceptor from
 * HttpErrorResponse, so stores and components never deal with raw HTTP errors.
 */
export type ApiErrorKind =
  'network' | 'unauthorized' | 'forbidden' | 'not-found' | 'conflict' | 'server';

export interface ApiError {
  readonly kind: ApiErrorKind;
  readonly status: number;
  readonly message: string;
  /** Machine-readable code sent by the API, e.g. POLICY_NO_TAKEN. */
  readonly code?: string;
}

export function isApiError(value: unknown): value is ApiError {
  return typeof value === 'object' && value !== null && 'kind' in value && 'status' in value;
}
