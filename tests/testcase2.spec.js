import {test, expect} from '@playwright/test';

// test('check title of the page',async({page})=>{
//     await page.goto('https://www.youtube.com/')

//     await expect(page).toHaveTitle('YouTube')   

// })

test('check title of the page of letcodetest',async({page})=>{
    await page.goto('https://leetcode.com/')
    await expect(page).toHaveTitle("LeetCode - The World's Leading Online Programming Learning Platform")
    })