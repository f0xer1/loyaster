export function toggle<T>(all: readonly T[], list: readonly T[], item: T, on: boolean): T[] {
  return all.filter((value) => (value === item ? on : list.includes(value)));
}
