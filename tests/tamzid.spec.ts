import { test, expect } from '@playwright/test';
import { bbchelp } from '../pages/bbc_page';

test('helper', async({page}) => {

    await page.goto('https:bbc.com');
    const bbc = new bbchelp(page);

});