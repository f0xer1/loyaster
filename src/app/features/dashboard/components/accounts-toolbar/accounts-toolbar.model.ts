import { type AccountSortKey, type SortOrder } from '@features/dashboard/utils/accounts-query';

export interface SortChoice {
  readonly sort: AccountSortKey | null;
  readonly order: SortOrder;
}
