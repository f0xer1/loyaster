import { provideRouter } from '@angular/router';
import { type AccountRow } from '@shared/models/account';
import { render, screen, within } from '@testing-library/angular';
import { AccountsTable } from './accounts-table';

const ROWS: AccountRow[] = [
  {
    id: 101,
    name: 'NAMEX Tech Solutions',
    segment: 'Large Enterprise',
    line: 'D&O Liability',
    broker: 'Willis Towers',
    renewalDate: '2025-04-16',
    premium: 2_300_000,
    ratedPremium: 2_800_000,
    lossRatio: 32,
    appetite: 'High',
    status: 'Active',
    triage: 180,
    winnability: 'Very Strong',
  },
  {
    id: 104,
    name: 'GreenField Energy Ltd',
    segment: 'Energy Sector',
    line: 'Environmental Liability',
    broker: 'Aon Risk',
    renewalDate: '2025-07-22',
    premium: 1_200_000,
    ratedPremium: 1_400_000,
    lossRatio: 67,
    appetite: 'Cautious',
    status: 'Under review',
    triage: 158,
    winnability: 'Medium',
  },
];

describe('AccountsTable', () => {
  it('renders rows and emits sortChange from the header', async () => {
    const sortChange = vi.fn();
    await render(AccountsTable, {
      inputs: {
        state: { status: 'success', data: { items: ROWS, total: 2 } },
        sort: { sort: 'premium', order: 'desc' },
        caption: 'My accounts, page 1 of 1',
      },
      on: { sortChange },
      providers: [provideRouter([])],
    });

    const table = screen.getByRole('table', { name: 'My accounts, page 1 of 1' });
    const rows = within(table).getAllByRole('row');
    expect(rows).toHaveLength(3);
    expect(within(rows[1]).getByRole('link', { name: /NAMEX Tech Solutions/ })).toHaveProperty(
      'pathname',
      '/accounts/101',
    );
    expect(within(rows[2]).getByText('67%')).toBeTruthy();
    expect(within(rows[2]).getByRole('img', { name: 'Winnability: Medium, 2 of 4' })).toBeTruthy();

    const premium = screen
      .getByRole('button', { name: 'Premium, sorted descending' })
      .closest('th');
    expect(premium?.getAttribute('aria-sort')).toBe('descending');
    const broker = screen.getByRole('button', { name: 'Broker, sortable' });
    expect(broker.closest('th')?.getAttribute('aria-sort')).toBe('none');

    broker.click();
    expect(sortChange).toHaveBeenCalledWith('broker');
  });

  it('shows the error with a retry instead of the table', async () => {
    const retry = vi.fn();
    await render(AccountsTable, {
      inputs: {
        state: { status: 'error', error: { kind: 'network', status: 0, message: 'Offline.' } },
        sort: { sort: null, order: 'asc' },
        caption: 'My accounts',
      },
      on: { retry },
      providers: [provideRouter([])],
    });

    expect(screen.queryByRole('table')).toBeNull();
    screen.getByRole('button', { name: 'Try again' }).click();
    expect(retry).toHaveBeenCalledOnce();
  });
});
