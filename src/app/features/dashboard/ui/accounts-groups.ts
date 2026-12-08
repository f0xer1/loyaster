import { ACCOUNT_STATUSES, type AccountRow, APPETITES } from '@shared/models/account';
import { type ChoiceGroup } from '@shared/ui';
import { type AccountGroupKey } from '../data-access/accounts-query';

export interface AccountGroup {
  readonly id: string;
  /** Empty when the rows are not grouped. */
  readonly label: string;
  readonly rows: readonly AccountRow[];
}

const NO_GROUP = 'none';

export const ACCOUNT_GROUPINGS: readonly ChoiceGroup[] = [
  {
    label: 'Group by',
    choices: [
      { value: NO_GROUP, label: 'None' },
      { value: 'status', label: 'Status' },
      { value: 'line', label: 'Line' },
      { value: 'appetite', label: 'Appetite' },
    ],
  },
];

/** Menu value for a group key, and back; "none" stands for no grouping. */
export const groupChoice = (group: AccountGroupKey | null): string => group ?? NO_GROUP;
export const groupFromChoice = (value: string | undefined): AccountGroupKey | null =>
  value === 'status' || value === 'line' || value === 'appetite' ? value : null;

/**
 * Groups the rows of the page in a fixed order (statuses and appetites as the domain lists
 * them, lines alphabetically), keeping the sort order inside each group.
 */
export function groupAccounts(
  rows: readonly AccountRow[],
  group: AccountGroupKey | null,
): readonly AccountGroup[] {
  if (!group) return [{ id: 'all', label: '', rows }];
  const keys: readonly string[] =
    group === 'status'
      ? ACCOUNT_STATUSES
      : group === 'appetite'
        ? APPETITES
        : [...new Set(rows.map((row) => row.line))].sort((a, b) => a.localeCompare(b));
  return keys
    .map((key) => ({
      id: `${group}-${key}`,
      // "High" alone does not say what is high.
      label: group === 'appetite' ? `${key} appetite` : key,
      rows: rows.filter((row) => row[group] === key),
    }))
    .filter((item) => item.rows.length > 0);
}
