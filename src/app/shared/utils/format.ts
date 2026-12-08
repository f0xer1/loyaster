export type MoneyFormat = 'compact' | 'full';

const COMPACT = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
  notation: 'compact',
  maximumFractionDigits: 1,
});

const FULL = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
  minimumFractionDigits: 0,
  maximumFractionDigits: 2,
});

const PERCENT = new Intl.NumberFormat('en-US', { maximumFractionDigits: 1 });

/** $2.3M / $875K in tables and cards, $64,829.83 where the exact amount matters. */
export function formatMoney(value: number, format: MoneyFormat = 'compact'): string {
  return (format === 'compact' ? COMPACT : FULL).format(value);
}

/** Percent value that is already on the 0–100 scale: 41.66 becomes "41.7%". */
export function formatPercent(value: number | null, empty = '—'): string {
  return value === null ? empty : `${PERCENT.format(value)}%`;
}

const DATE = new Intl.DateTimeFormat('en-US', {
  month: 'numeric',
  day: 'numeric',
  year: '2-digit',
  timeZone: 'UTC',
});

/** ISO date as on the mockups, e.g. 2025-04-16 becomes 4/16/25. */
export function formatDate(value: string | null, empty = '—'): string {
  return value === null ? empty : DATE.format(new Date(value));
}

const FILE_SIZE = new Intl.NumberFormat('en-US', { maximumFractionDigits: 1 });

/** 412 KB, 8.2 MB: binary units, as file managers show them. */
export function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  const kb = bytes / 1024;
  if (kb < 1024) return `${FILE_SIZE.format(Math.round(kb))} KB`;
  return `${FILE_SIZE.format(kb / 1024)} MB`;
}
