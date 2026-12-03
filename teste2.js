const { chromium } = require("playwright")

(async() => {
    const browser = await chromium.launch()
    const context = await browser.newContext()
    const page = await context.newPage()
    await page.goto('https://demo.realworld.show/login')

    //HTML attribute - class 
    //const signIn = await page.$('.btn');

    //CSS - Selector 
    //const signIn = await page.$('css=button');
    //const signIn = await page.$('button');

    //XPath selector 
    //const signIn = await page.$('xpath=//button[@type = "submit"]')
    //const signIn = await page.$('//button[@type = "submit"]')

    //Text context 
    //const signIn = await page.$('text="Sign in"')
    //const signIn = await page.$('text=Sign in')
    //const signIn = await page.$('"Sign in"')
    //MELHOR PARA USAR COM TEXTO 
    const signInText = await page.$("'Sign in'")

    //Using Element Hangle
    const form = await page.$('css=form')
    const signIn = await form.$("'Sign in'")

    //MELHOR PARA USAR EM "Cascata"
    const signInBetter = await page.$("form >> 'Sign in'")
    await signInBetter.click()

    //Uso em caso de class com nomes parecidos, $$ serve para pegar mais de um campo com o nome da class. 
    const input = await page.$$('.form-control')
    await input[0].click()
    await input[1].click()
})  