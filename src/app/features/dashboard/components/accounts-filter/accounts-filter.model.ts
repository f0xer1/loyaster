import { type AccountStatus, type Appetite } from '@shared/models/account';

export interface AccountsFilterValue {
  readonly status: readonly AccountStatus[];
  readonly appetite: readonly Appetite[];
}
