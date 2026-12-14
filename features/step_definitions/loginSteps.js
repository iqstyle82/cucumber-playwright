const { Given, When, Then, After, setDefaultTimeout } = require('@cucumber/cucumber');
const { chromium } = require('playwright');
const assert = require('node:assert/strict');

setDefaultTimeout(30 * 1000);

let browser;
let page;

Given('I open the browser', async function () {
    browser = await chromium.launch({
        headless: true,
    });

    page = await browser.newPage();
});

When('I navigate to the website', async function () {
    await page.goto('https://www.indpro.se', {
        waitUntil: 'domcontentloaded',
        timeout: 30 * 1000,
    });
});

Then('I verify the page title', async function () {
    await page.waitForFunction(() => document.title.length > 0);
    const title = await page.title();
    assert.match(title, /Indpro/i);
});

After(async function () {
    if (browser) {
        await browser.close();
    }
});