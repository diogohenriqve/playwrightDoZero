const { chromium } = require('playwright');

(async() => {

    //Headless serve para que o Playwright abra o browser para rodar o teste, e o SlowMo para atrasar a execução do testes em alguns segundos.
    const browser = await chromium.launch({headless:false, slowMo:1000})
    const context = await browser.newContext()
    const page = await context.newPage()
    await page.goto('https://demo.realworld.show/login')

    await page.fill('input[type = "email"]','diogosantana917@gmail.com')
    await page.press('input[type = "email"]','Tab')
    await page.type('input[type = "password"]','test123')

    await page.focus('form >> "Sign in"')
    await page.click('form >> "Sign in"')    

    await browser.close();
    
}) ();