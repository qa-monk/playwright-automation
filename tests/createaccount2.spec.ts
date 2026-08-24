import { test, expect } from '@playwright/test';
import { createFakeCustomerData } from '../data/customerinfo.data';

test('TC_001_Create a new QA Brains account', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'Sign In Sign In' }).click();
  await page.getByRole('link', { name: 'Sign up' }).click();
  //await page.getByRole('textbox', { name: 'eg. John Doe' }).click();
  await page.getByRole('textbox', { name: 'eg. John Doe' }).fill(createFakeCustomerData().name);
  await page.getByRole('textbox', { name: 'eg. user@user.com' }).fill(createFakeCustomerData().email);
  await page.locator('select[name="country_id"]').selectOption(createFakeCustomerData().country_id);
  await page.locator('select[name="profession"]').selectOption(createFakeCustomerData().accountType);
  await page.getByRole('textbox', { name: 'Password', exact: true }).fill(createFakeCustomerData().password);
  await page.getByRole('textbox', { name: 'Confirm password' }).fill(createFakeCustomerData().confirmPassword);
  await page.getByRole('checkbox', { name: 'By clicking signup you are' }).check();
  await page.getByRole('button', { name: 'Sign Up Sign Up' }).click();
  await page.getByText('Successfully registered').dblclick();
  await page.getByText('Successfully login').dblclick();
});