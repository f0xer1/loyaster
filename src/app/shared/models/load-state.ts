import { type ApiError } from './api-error';

/**
 * State of one asynchronous data source. `previous` keeps the last good data on screen
 * while a reload runs or after it fails, instead of flashing a skeleton.
 */
export type LoadState<T> =
  | { readonly status: 'loading'; readonly previous?: T }
  | { readonly status: 'success'; readonly data: T }
  | { readonly status: 'error'; readonly error: ApiError; readonly previous?: T };

/** Data to render for any state: fresh data, or the previous data while loading or failed. */
export function dataOf<T>(state: LoadState<T>): T | undefined {
  return state.status === 'success' ? state.data : state.previous;
}
