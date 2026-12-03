const { chromium, devices } = require('playwright');
const { expect } = require('expect');

(async () => {
    const browser = await chromium.launch({ headless: false })
    const iphone11 = devices["iPhone 11"];
    const context = await browser.newContext({... iphone11})
    const page = await context.newPage()

    await page.goto('https://www.maps.ie/coordinates.html')

    await browser.close();
}) ();

