import { test, expect } from '@playwright/test';

const BASE_URL = process.env.BASE_URL || 'http://localhost:3000';

test('has title and manages invoices', async ({ page }) => {
  // 1. Visit Portal
  await page.goto(BASE_URL);
  
  // 2. Check Landing Page
  await expect(page).toHaveTitle(/DevSecOps/);
  
  // 3. Click Manage Invoices
  await page.getByRole('link', { name: /Manage Invoices/i }).click();
  
  // 4. Verify navigation and page content
  await expect(page.locator('h1')).toContainText('Invoices');
  
  // 5. Ensure Table of invoices is rendered
  await page.waitForSelector('table');
});
