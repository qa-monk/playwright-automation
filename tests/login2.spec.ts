import { test, expect } from '@playwright/test';
import dotenv from 'dotenv'
import { getUserData } from '../data/user.data'

test('TC_001_Login', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'Sign In Sign In' }).click();
  await page.getByRole('textbox', { name: 'eg. user@user.com' }).click();
  await page.getByRole('textbox', { name: 'eg. user@user.com' }).fill(getUserData().emailAddress);
  await page.getByRole('textbox', { name: 'Password' }).click();
  await page.getByRole('textbox', { name: 'Password' }).fill(getUserData().password);
  await page.getByRole('button', { name: 'Sign In Sign In' }).click();
  //await page.getByRole('button', { name: 'Logged User' }).click();
}); 