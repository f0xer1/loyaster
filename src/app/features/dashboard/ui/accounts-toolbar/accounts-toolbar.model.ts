import {
  type AccountSortKey,
  type SortOrder,
} from '@features/dashboard/data-access/accounts-query';

export interface SortChoice {
  readonly sort: AccountSortKey | null;
  readonly order: SortOrder;
}
