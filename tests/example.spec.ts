import{test, expect} from "@playwright/test"
test('testdata', async({page})=>{
 await page.goto('https://www.saucedemo.com/')
});


