import { type ApiError } from './api-error';

export type LoadState<T> =
  | { readonly status: 'loading'; readonly previous?: T }
  | { readonly status: 'success'; readonly data: T }
  | { readonly status: 'error'; readonly error: ApiError; readonly previous?: T };

export function dataOf<T>(state: LoadState<T>): T | undefined {
  return state.status === 'success' ? state.data : state.previous;
}
