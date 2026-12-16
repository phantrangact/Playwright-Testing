import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';

test.describe('Playwright homepage', () => {
  test('has title', async ({ page }) => {
    await page.goto('/');
    await expect(page).toHaveTitle(/Playwright/);
  });

  test('get started link opens Installation page', async ({ page }) => {
    const home = new HomePage(page);
    await home.goto();
    await home.clickGetStarted();

    await expect(page.getByRole('heading', { name: 'Installation' })).toBeVisible();
  });
});
