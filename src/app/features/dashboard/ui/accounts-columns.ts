import { type AccountSortKey } from '../data-access/accounts-query';

export type AccountColumnKind =
  | 'account'
  | 'text'
  | 'date'
  | 'money'
  | 'accent-money'
  | 'loss-ratio'
  | 'appetite'
  | 'status'
  | 'triage'
  | 'winnability';

export interface AccountColumn {
  readonly id: string;
  readonly label: string;
  readonly kind: AccountColumnKind;
  /** Null for columns the API cannot sort by. */
  readonly sortKey: AccountSortKey | null;
  readonly numeric?: boolean;
}

/** Adding or reordering a column touches this list only; the template switches on `kind`. */
export const ACCOUNT_COLUMNS: readonly AccountColumn[] = [
  { id: 'name', label: 'Account name/type', kind: 'account', sortKey: 'name' },
  { id: 'line', label: 'Line', kind: 'text', sortKey: 'line' },
  { id: 'broker', label: 'Broker', kind: 'text', sortKey: 'broker' },
  { id: 'renewalDate', label: 'Renewal date', kind: 'date', sortKey: 'renewalDate' },
  { id: 'premium', label: 'Premium', kind: 'accent-money', sortKey: 'premium', numeric: true },
  {
    id: 'ratedPremium',
    label: 'Rated premium',
    kind: 'money',
    sortKey: 'ratedPremium',
    numeric: true,
  },
  { id: 'lossRatio', label: 'Loss ratio', kind: 'loss-ratio', sortKey: 'lossRatio' },
  { id: 'appetite', label: 'Appetite', kind: 'appetite', sortKey: 'appetite' },
  { id: 'status', label: 'Status', kind: 'status', sortKey: 'status' },
  { id: 'triage', label: 'Triage', kind: 'triage', sortKey: 'triage' },
  { id: 'winnability', label: 'Winnability', kind: 'winnability', sortKey: 'winnabilityScore' },
];
