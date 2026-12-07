import { test, expect } from '@playwright/test';
test('renders four profiles with courses and shared statistics without console errors', async ({ page }) => {
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
  await page.goto('/');
  await expect(page.locator('.student-card')).toHaveCount(4);
  await expect(page.locator('.course-tag')).toHaveCount(8);
  await expect(page.locator('.summary')).toContainText('3.80');
  await expect(page.getByRole('heading', { name: 'Ayesha Rahman' })).toBeVisible();
  await page.getByRole('link', { name: 'Students', exact: true }).click();
  await expect(page).toHaveURL(/#students$/);
  expect(errors).toEqual([]);
});
test('fits mobile and tablet screens with loaded avatars', async ({ page }) => {
  for (const width of [375, 768, 1440]) {
    await page.setViewportSize({ width, height: 1000 });
    await page.goto('/');
    await expect(page.locator('.student-card')).toHaveCount(4);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    expect(await page.locator('.avatar').evaluateAll(images => images.every(img => img.complete && img.naturalWidth > 0))).toBe(true);
  }
  await page.screenshot({ path: 'test-results/lab-3-desktop.png', fullPage: true });
});


