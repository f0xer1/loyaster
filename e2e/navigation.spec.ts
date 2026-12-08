import { expect, test } from '@playwright/test';

test('Accounts returns to "My accounts" with the same filters', async ({ page }) => {
  await page.goto('/dashboard?status=Active');
  const accounts = page.getByRole('table', { name: /My accounts/ });
  await accounts.getByRole('link', { name: /Maritime Logistics Corp/ }).click();
  await expect(page).toHaveURL(/\/accounts\/103$/);

  const nav = page.getByRole('navigation', { name: 'Main' });
  await expect(nav.getByRole('link', { name: 'Accounts' })).toHaveAttribute('aria-current', 'true');
  await nav.getByRole('link', { name: 'Accounts' }).click();

  await expect(page).toHaveURL(/\/dashboard\?status=Active$/);
  const section = page.locator('#my-accounts');
  await expect(section).toBeFocused();
  await expect(section).toBeInViewport();

  const headerBottom = await page
    .locator('header')
    .evaluate((el) => el.getBoundingClientRect().bottom);
  const sectionTop = await section.evaluate((el) => el.getBoundingClientRect().top);
  expect(sectionTop).toBeGreaterThanOrEqual(headerBottom);

  await page.reload();
  await expect(page.getByRole('table', { name: /My accounts/ })).toBeVisible();
  expect(await page.evaluate(() => window.scrollY)).toBe(0);
});
