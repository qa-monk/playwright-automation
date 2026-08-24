import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'Sign In Sign In' }).click();
  await page.getByRole('link', { name: 'Sign up' }).click();
  //await page.getByRole('textbox', { name: 'eg. John Doe' }).click();
  await page.getByRole('textbox', { name: 'eg. John Doe' }).fill('ketan');
  //await page.getByRole('textbox', { name: 'eg. user@user.com' }).click();
  //await page.getByRole('textbox', { name: 'eg. user@user.com' }).fill('ketan.d@');
  //await page.getByRole('textbox', { name: 'eg. user@user.com' }).click();
  await page.getByRole('textbox', { name: 'eg. user@user.com' }).fill('ketan1.d@yopmail.com');
  await page.locator('select[name="country_id"]').selectOption('103');
  await page.locator('select[name="profession"]').selectOption('1');
  //await page.getByRole('textbox', { name: 'Password', exact: true }).click();
  await page.getByRole('textbox', { name: 'Password', exact: true }).fill('Plugins@007');
  //await page.getByRole('textbox', { name: 'Confirm password' }).click();
  await page.getByRole('textbox', { name: 'Confirm password' }).fill('Plugins@007');
  await page.getByRole('checkbox', { name: 'By clicking signup you are' }).check();
  await page.getByRole('button', { name: 'Sign Up Sign Up' }).click();
  await page.getByText('Successfully registered').dblclick();
  await page.getByText('Successfully login').dblclick();
});