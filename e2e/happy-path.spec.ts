import { expect, test } from '@playwright/test';

/**
 * Dashboard to policy: URL state survives a reload, the account opens from the table,
 * and a new policy goes through the async check and lands in the table.
 */
test('filters accounts, opens an account and adds a policy', async ({ page }) => {
  await page.goto('/');
  await expect(page).toHaveURL(/\/dashboard$/);
  await expect(page.getByText(/Hi Arthur, welcome! You have 12 open tasks/)).toBeVisible();

  // Work queue tab is kept in the URL.
  await page.getByRole('tab', { name: 'Pending Review (8)' }).click();
  await expect(page).toHaveURL(/tab=pending/);
  const queuePanel = page.getByRole('tabpanel');
  await expect(queuePanel.getByRole('row')).toHaveCount(9);

  // Filter and sort "My accounts".
  await page.getByRole('button', { name: 'Filter' }).click();
  await page.getByRole('checkbox', { name: 'Under review' }).check();
  await page.getByRole('button', { name: 'Apply' }).click();
  await expect(page).toHaveURL(/status=Under%20review/);

  const accounts = page.getByRole('table', { name: /My accounts/ });
  const statusCells = accounts.locator('tbody ui-status-dot');
  await expect(statusCells.first()).toHaveText('Under review');
  for (const status of await statusCells.allTextContents()) {
    expect(status.trim()).toBe('Under review');
  }

  await page.getByRole('button', { name: 'Premium, sortable', exact: true }).click();
  await expect(page).toHaveURL(/sort=premium/);
  await expect(
    page.getByRole('button', { name: 'Premium, sorted ascending', exact: true }),
  ).toBeVisible();

  // Reload keeps tab, filter and sort.
  await page.reload();
  await expect(page.getByRole('tab', { name: /Pending Review/ })).toHaveAttribute(
    'aria-selected',
    'true',
  );
  await expect(page.getByRole('button', { name: 'Filter, 1 active' })).toBeVisible();
  await expect(
    page.getByRole('button', { name: 'Premium, sorted ascending', exact: true }),
  ).toBeVisible();

  // Reset, search and open the account.
  await page.getByRole('button', { name: 'Reset' }).click();
  await page.getByRole('searchbox', { name: 'Search accounts' }).fill('Maritime');
  await expect(page).toHaveURL(/q=Maritime/);
  await page.getByRole('link', { name: /Maritime Logistics Corp/ }).click();
  await expect(page).toHaveURL(/\/accounts\/103$/);
  await expect(
    page.getByRole('heading', { level: 1, name: 'Maritime Logistics Corp' }),
  ).toBeVisible();

  const policies = page.getByRole('region', { name: 'Policies table' });
  const total = policies.getByRole('rowheader', { name: /TOTAL/ });
  await expect(total).toHaveText(/TOTAL \(\d+\)/);
  const countBefore = Number(/\d+/.exec((await total.textContent()) ?? '')?.[0]);

  // Open the form; focus starts in the first field.
  await page.getByRole('button', { name: 'Add policy' }).first().click();
  const dialog = page.getByRole('dialog', { name: 'Add policy' });
  await expect(dialog).toBeVisible();
  await expect(dialog.getByLabel('Line of business')).toBeFocused();

  // A taken number is reported inline.
  const policyNo = dialog.getByLabel('Policy number');
  await policyNo.fill('17030212');
  await expect(dialog.getByText('This policy number is already in use.')).toBeVisible();

  // A free number saves.
  const number = `E2E-${Date.now().toString(36).slice(-6).toUpperCase()}`;
  await policyNo.fill(number);
  await dialog.getByLabel('Line of business').selectOption('Cyber Liability');
  await dialog.getByLabel('Effective date').fill('2026-07-01');
  await dialog.getByLabel('Expiration date').fill('2027-07-01');
  await dialog.getByLabel('Renewal premium, $').fill('120000');
  await expect(dialog.getByRole('button', { name: 'Add policy' })).toBeEnabled();
  await dialog.getByRole('button', { name: 'Add policy' }).click();

  await expect(dialog).toBeHidden();
  await expect(page).toHaveURL(/\/accounts\/103$/);
  await expect(policies.getByRole('row', { name: new RegExp(number) })).toBeVisible();
  await expect(total).toHaveText(`TOTAL (${countBefore + 1})`);
  await expect(
    page.getByRole('status').filter({ hasText: `Policy ${number} added.` }),
  ).toBeVisible();
});
