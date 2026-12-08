/** Keeps the canonical order, so the URL does not depend on the click order. */
export function toggle<T>(all: readonly T[], list: readonly T[], item: T, on: boolean): T[] {
  return all.filter((value) => (value === item ? on : list.includes(value)));
}
