import { test, expect } from '@playwright/test';
import { APP_NAME } from '../src/lib/site-config';

test('login shows custom branding and defaults to light', async ({ page }) => {
  await page.goto('/login');
  await expect(page.getByRole('img', { name: `${APP_NAME} logo` })).toBeVisible();
  await expect(page.getByText(`Sign in to your ${APP_NAME} account`, { exact: true })).toBeVisible();
  await expect(page).toHaveTitle(new RegExp(APP_NAME));
  await expect(page.locator('html')).not.toHaveClass(/dark/);
  expect(await page.locator('a[href*="gymkhana.fit"]').count()).toBe(0);
});

test('saved dark theme remains available', async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem('theme', 'dark'));
  await page.goto('/login');
  await expect(page.locator('html')).toHaveClass(/dark/);
});

test('signup uses custom branding without external marketing navigation', async ({ page }) => {
  await page.goto('/signup');
  await expect(page.getByRole('img', { name: `${APP_NAME} logo` })).toBeVisible();
  expect(await page.locator('a[href*="gymkhana.fit"]').count()).toBe(0);
});

test('legacy marketing bookmarks stay local', async ({ page }) => {
  await page.goto('/developers');
  await expect(page).toHaveURL(/\/login$/);
});
