const { chromium } = require('playwright');

(async () => {

    const browser = await chromium.launch()
    const context = await browser.newContext()
    const page = await context.newPage()

    await page.goto('https://demo.realworld.show/login')

    const [newPage] = await Promise.all([
        context.waitForEvent('page'),
        page.click('a[target="_blank"]') // Abre a nova janela
    ])

    //Pop-up:
    /*
    const [popup] = await Promisse.all([
        page.waitForEvent('popup'),
        page.click('#open')    
    ])

    await browser.close()
    */ 

    await newPage.waitForLoadState()

    console.log(await page.title())
    console.log(await newPage.title())

    await browser.close()
})();
