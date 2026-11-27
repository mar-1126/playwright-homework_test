import { test, expect } from '@playwright/test';

test('guest can find instructions for BMW X5', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'Guest log in', exact: true }).click();
  await page.getByRole('link', { name: 'Instructions', exact: true }).click();

  await expect(
    page.getByRole('heading', { name: 'Instructions', exact: true })
  ).toBeVisible();

  await page.getByRole('button', { name: 'Audi', exact: true }).click();
  await page.getByText('BMW', { exact: true }).click();
  await page.getByRole('button', { name: '3', exact: true }).click();
  await page.getByText('X5', { exact: true }).click();
  await page.getByRole('button', { name: 'Search', exact: true }).click();

  const allResultCards = page.getByRole('listitem');
  const resultCards = allResultCards.filter({ hasText: 'BMW X5' });
  await expect(resultCards).not.toHaveCount(0);
  await expect(allResultCards.filter({ hasNotText: 'BMW X5' })).toHaveCount(0);

  const resultCount = await resultCards.count();
  for (let index = 0; index < resultCount; index++) {
    const card = resultCards.nth(index);
    await expect(card).toBeVisible();
    await expect(card).toContainText('BMW X5');
    await expect(
      card.getByRole('link', { name: 'Download', exact: true })
    ).toHaveCount(1);
  }
});
