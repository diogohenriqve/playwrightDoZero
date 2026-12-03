const { chromium } = require('playwright');
const expect  = require('expect');

(async () => {
    const browser = await chromium.launch({headless:false, slowMo:50})
    const context = await browser.newContext()
    context.setDefaultTimeout(45000)
    const page = await context.newPage()
    page.setDefaultTimeout(45000)

    await page.goto('https://demo.realworld.show/login')
    const title = await page.title()
    expect(title).toBe('Conduit')

    await page.fill('input[type = "email"]','diogosantana917@gmail.com')
    await page.press('input[type = "email"]','Tab')
    await page.fill('input[type = "password"]','test123')
    await page.click('form >> "Sign in"', {timeout: 45000})

    await page.waitForTimeout(5000)
    await page.waitForSelector('.ion-compose')

    await Promise.all([
        page.waitForNavigation(), //Esperar a nova página carregar totalmente, para depois direcionar a nova página
        await page.click('form >> "Sign in"'),
    ])

    await page.waitForLoadState(); //Espera a página do teste atual terminar de carregar por completo.

    await browser.close();
}) ();