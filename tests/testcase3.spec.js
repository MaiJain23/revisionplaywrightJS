//@ts-check

import {test,expect} from "@playwright/test"

test('checking headline of the page',async({page})=>{
    
    await page.goto('https://leetcode.com/')
    let headingelement=await page.locator('h1')
    let text = await  headingelement.textContent()
    console.log(text)
    await expect(text).toEqual('A New Way to Learn')


})