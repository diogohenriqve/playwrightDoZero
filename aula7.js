const { chromium } = require('playwright');
const expect  = require('expect');

(async () => {
    const browser = await chromium.launch()
    const context = await browser.newContext()
    const page = await context.newPage()
    await page.goto('https://demo.realworld.show/login')

    await page.fill('input[type = "email"]','diogosantana917@gmail.com')
    await page.press('input[type = "email"]','Tab')
    await page.type('input[type = "password"]','test123')
    await page.click('form >> "Sign in"')

    await page.waitForTimeout(5000)

    const logoText = await page.$eval('.navbar-brand', el => el.innerText)
    expect(logoText).toBe('conduit')

    const logoHref = await page.$eval('.navbar-brand', el => el.href)
    expect(logoHref).toBeDefinded()

    const popularTagsCount = await page.$$eval('.tag-default', el => el.length)
    expect(popularTagsCount).toBeGreaterThanOrEqual(5)
    expect(popularTagsCount).toBeLessThanOrEqual(30)
    expect(popularTagsCount).toEqual(20)

    const html = await page.innerHTML('.feed-toggle')
    expect(html).toMatch("Your feed")

    await browser.close()

}) ();