import { type AccountRow } from '@shared/models/account';
import { groupAccounts } from './accounts-groups';

const row = (id: number, patch: Partial<AccountRow>) =>
  ({ id, line: 'Marine Cargo', status: 'Active', appetite: 'High', ...patch }) as AccountRow;

const rows = [
  row(1, { status: 'Under review', line: 'Property' }),
  row(2, { appetite: 'Cautious' }),
  row(3, { status: 'Under review', appetite: 'Medium' }),
  row(4, { line: 'D&O Liability' }),
];
const view = (group: Parameters<typeof groupAccounts>[1]) =>
  groupAccounts(rows, group).map((item) => [item.label, item.rows.map((r) => r.id)]);

describe('groupAccounts', () => {
  it('keeps one unlabelled group when not grouping', () => {
    expect(view(null)).toEqual([['', [1, 2, 3, 4]]]);
  });

  it('orders status and appetite groups as the domain lists them', () => {
    expect(view('status')).toEqual([
      ['Active', [2, 4]],
      ['Under review', [1, 3]],
    ]);
    expect(view('appetite')).toEqual([
      ['High appetite', [1, 4]],
      ['Medium appetite', [3]],
      ['Cautious appetite', [2]],
    ]);
  });

  it('orders lines alphabetically, keeping the row order inside', () => {
    expect(view('line')).toEqual([
      ['D&O Liability', [4]],
      ['Marine Cargo', [2, 3]],
      ['Property', [1]],
    ]);
  });
});
