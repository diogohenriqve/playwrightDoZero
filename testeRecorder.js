import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://todomvc.com/examples/react/dist/');
  await page.getByTestId('text-input').click();
  await page.getByTestId('text-input').fill('jogar gta 6');
  await page.getByTestId('text-input').press('Enter');
  await page.getByTestId('text-input').fill('levar o guilherme');
  await page.getByTestId('text-input').press('Enter');
});

//Para rodar o recorder executar o comando **npx playwright codegen + (ur) **