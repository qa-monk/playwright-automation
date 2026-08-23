import { test, expect } from '@playwright/test';
import dotenv from 'dotenv'

test('test', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'Sign In Sign In' }).click();
  await page.getByRole('textbox', { name: 'eg. user@user.com' }).click();
  await page.getByRole('textbox', { name: 'eg. user@user.com' }).fill(`${process.env.EMAIL}`);
  await page.getByRole('textbox', { name: 'Password' }).click();
  await page.getByRole('textbox', { name: 'Password' }).fill(`${process.env.PASSWORD}`);
  await page.getByRole('button', { name: 'Sign In Sign In' }).click();
  //await page.getByRole('button', { name: 'Logged User' }).click();
});