import { mkdir } from 'node:fs/promises';
import path from 'node:path';
import { test as setup, expect } from '@playwright/test';

const authDirectory = path.join(__dirname, '..', 'playwright', '.auth');
const authFile = path.join(authDirectory, 'user.json');

setup('authenticate', async ({ page }) => {
  await page.goto('/');
  await page.fill('#user-name', process.env.SAUCE_USERNAME ?? 'standard_user');
  await page.fill('#password', process.env.SAUCE_PASSWORD ?? 'secret_sauce');
  await page.click('#login-button');
  await expect(page).toHaveURL(/inventory\.html$/);

  await mkdir(authDirectory, { recursive: true });
  await page.context().storageState({ path: authFile });
});
