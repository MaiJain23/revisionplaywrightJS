/*
<input class="input__2o8B " spellcheck="false" autocorrect="off" autocapitalize="off" 
name="login" autocomplete="username" maxlength="254" data-cy="username" 
placeholder="Username or E-mail" id="id_login" value="">
*/


import { test, expect } from '@playwright/test'

test('getting locators', async ({ page }) => {



    // id 
    // getByLabel()
    // getByPlaceholder()
    // getByText()/ GetByRole()
    // CSS
    // Xpath
    // nth
    await page.goto('https://leetcode.com/accounts/login/')
    // CSS
    await page.locator('[name="login"]')
    await page.locator('input')
    await page.locator('[placeholder="Username or E-mail"]')
    await page.locator('input[name="login"]')
    await page.locator('.input__2o8B')
    // getByPlaceholder()

    await page.getByPlaceholder('Username or E-mail')
    //xpath
    await page.locator('//[@name="login"]')

      // getByLabel()
      await page.getByLabel('Username or E-mail')


})