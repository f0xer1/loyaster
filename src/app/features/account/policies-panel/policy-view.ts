import { POLICY_STATUSES, type PolicyStatus } from '@shared/models/policy';
import { type ChoiceGroup } from '@shared/ui';
import { type PolicyRow } from '../data-access/policy-math';

export type PolicyGroupBy = 'none' | 'status' | 'line';

export interface PolicyGroup {
  readonly id: string;
  /** Empty when the rows are not grouped. */
  readonly label: string;
  readonly rows: readonly PolicyRow[];
}

const STATUS = 'status:';
const LINE = 'line:';

export const POLICY_GROUPINGS: readonly ChoiceGroup<PolicyGroupBy>[] = [
  {
    label: 'Group by',
    choices: [
      { value: 'none', label: 'None' },
      { value: 'status', label: 'Status' },
      { value: 'line', label: 'Line' },
    ],
  },
];

/** Filter choices: the two statuses, and the lines this account actually has. */
export function policyFilters(rows: readonly PolicyRow[]): ChoiceGroup[] {
  const lines = [...new Set(rows.map((row) => row.lob))].sort((a, b) => a.localeCompare(b));
  return [
    {
      label: 'Status',
      choices: POLICY_STATUSES.map((status) => ({ value: STATUS + status, label: status })),
    },
    { label: 'Line', choices: lines.map((line) => ({ value: LINE + line, label: line })) },
  ];
}

/**
 * Search by line or policy number. Choices within Status or within Line are
 * alternatives; Status and Line together must both match.
 */
export function filterPolicies(
  rows: readonly PolicyRow[],
  term: string,
  filters: readonly string[],
): readonly PolicyRow[] {
  const needle = term.trim().toLowerCase();
  const statuses = valuesOf(filters, STATUS);
  const lines = valuesOf(filters, LINE);
  return rows.filter(
    (row) =>
      (!needle ||
        row.lob.toLowerCase().includes(needle) ||
        row.policyNo.toLowerCase().includes(needle)) &&
      (statuses.length === 0 || statuses.includes(row.status)) &&
      (lines.length === 0 || lines.includes(row.lob)),
  );
}

/** Groups keep the table order inside; empty groups are left out. */
export function groupPolicies(
  rows: readonly PolicyRow[],
  groupBy: PolicyGroupBy,
): readonly PolicyGroup[] {
  switch (groupBy) {
    case 'none':
      return rows.length ? [{ id: 'all', label: '', rows }] : [];
    case 'status':
      return POLICY_STATUSES.map((status: PolicyStatus) => ({
        id: STATUS + status,
        label: status,
        rows: rows.filter((row) => row.status === status),
      })).filter((group) => group.rows.length > 0);
    case 'line':
      return [...new Set(rows.map((row) => row.lob))]
        .sort((a, b) => a.localeCompare(b))
        .map((line) => ({
          id: LINE + line,
          label: line,
          rows: rows.filter((row) => row.lob === line),
        }));
  }
}

function valuesOf(filters: readonly string[], prefix: string): string[] {
  return filters
    .filter((value) => value.startsWith(prefix))
    .map((value) => value.slice(prefix.length));
}
