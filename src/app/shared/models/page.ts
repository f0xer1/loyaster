/** One page of a server-paginated list. */
export interface Page<T> {
  readonly items: readonly T[];
  readonly total: number;
}
