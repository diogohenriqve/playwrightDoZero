const { chromium } = require('playwright');
const { expect } = require('expect');

(async () => {
    const browser = await chromium.launch()
    const context = await browser.newContext()
    const page = await context.newPage()

    await page.goto('https://demo.realworld.show/login')

    await page.fill('input[type = "email"]','diogosantana917@gmail.com')
    await page.press('input[type = "email"]','Tab')
    await page.fill('input[type = "password"]','test123')
    await page.click('form >> "Sign in"', {timeout: 45000})

    // Espera o feed aparecer (com tempo maior e mensagem clara)
    await page.waitForSelector('.feed-toggle', { timeout: 15000 });

    const html = await page.innerHTML('.feed-toggle')
    expect(html).toMatch('Your Feed')

    await context.storageState({path: 'state.json'})

    await browser.close()
    
}) ();