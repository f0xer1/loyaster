export type ApiErrorKind =
  'network' | 'unauthorized' | 'forbidden' | 'not-found' | 'conflict' | 'server';

export interface ApiError {
  readonly kind: ApiErrorKind;
  readonly status: number;
  readonly message: string;
  readonly code?: string;
}

export function isApiError(value: unknown): value is ApiError {
  return typeof value === 'object' && value !== null && 'kind' in value && 'status' in value;
}
