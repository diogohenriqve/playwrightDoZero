const { chromium } = require('playwright');
const expect  = require('expect');

(async () => {
    const browser = await chromium.launch({headless:false, slowMo:50})
    const context = await browser.newContext()
    const page = await context.newPage()

    await page.goto('https://demo.realworld.show/login')
    const title = await page.title()
    expect(title).toBe('Conduit')

    await page.fill('input[type = "email"]','diogosantana917@gmail.com')
    await page.press('input[type = "email"]','Tab')
    await page.fill('input[type = "password"]','test123')
    await page.click('form >> "Sign in"')

    await page.click('.ion-compose')
    const url = await page.url() 
    expect(url).toContain('editor')   

    //Voltar para pagina anterior
    await page.goBack()
    await page.waitForTimeout(2000)

    //Ir para proxima pagina
    await page.goForward()
    await page.waitForTimeout(2000)

    //Atulizar a pagina atual
    await page.reload()

    //Fechar o browse
    await browser.close()

}) ();