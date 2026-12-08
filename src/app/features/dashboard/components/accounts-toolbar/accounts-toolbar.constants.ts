import { ACCOUNT_COLUMNS } from '@features/dashboard/constants/accounts-columns';
import { type ChoiceGroup } from '@shared/ui';

export const DEFAULT_SORT = 'default';

export const SORT_CHOICES: readonly ChoiceGroup[] = [
  {
    label: 'Sort by',
    choices: [
      { value: DEFAULT_SORT, label: 'Default order' },
      ...ACCOUNT_COLUMNS.flatMap((column) =>
        column.sortKey ? [{ value: column.sortKey, label: column.label }] : [],
      ),
    ],
  },
  {
    label: 'Order',
    choices: [
      { value: 'asc', label: 'Ascending' },
      { value: 'desc', label: 'Descending' },
    ],
  },
];
