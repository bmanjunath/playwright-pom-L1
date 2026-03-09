//import {test, expect} from '@playwright/test'
import { readDataFromExcel } from '../src/utils/excelReader';
import { test, expect } from '../src/fixtures/test.fixture';
import { moveSliderToRange } from '../src/helpers/slideHelper';
import { FormPage } from '../src/pages/form';


const testData = readDataFromExcel('testData.csv');

const user = testData[0];

console.log('testdata-->', user);
//const user = testData[0];

test('Fill form ', async ({ formHelper, page, formPage }) => {


    await formHelper.fillFormFromHelper(user);



    // await expect(page).toHaveURL(/testautomationpractice/);

});


test('Start Stop Button Validation', async ({ page }) => {

    await page.goto('https://testautomationpractice.blogspot.com/');

    const startBtn = page.getByRole('button', { name: 'START' });
    const stopBtn = page.getByRole('button', { name: 'STOP' });

    await startBtn.click();
    await expect(stopBtn).toHaveText('STOP');

    await stopBtn.click();

    await expect(startBtn).toHaveText('START');

});

test('Alerts Handling', async ({ page }) => {

    await page.goto('https://testautomationpractice.blogspot.com/');

    // Simple Alert
    page.once('dialog', async dialog => {
        console.log(dialog.message());
        await dialog.accept();
    });

    await page.getByRole('button', { name: 'Simple Alert' }).click();


    // Confirmation Alert
    page.once('dialog', async dialog => {
        await dialog.dismiss();
    });

    await page.getByRole('button', { name: 'Confirmation Alert' }).click();


    // Prompt Alert
    page.once('dialog', async dialog => {
        await dialog.accept('Playwright');
    });

    await page.getByRole('button', { name: 'Prompt Alert' }).click();

});

test('New Window Handling', async ({ page, context }) => {

    await page.goto('https://testautomationpractice.blogspot.com/');

    const newTabBtn = page.getByRole('button', { name: 'New Tab' });

    await expect(newTabBtn).toBeVisible();

    const [newPage] = await Promise.all([
        context.waitForEvent('page'),
        newTabBtn.click()
    ]);

    await newPage.waitForLoadState();

    console.log('New page title:', await newPage.title());

});

test('Popup Window Handling', async ({ page }) => {
    await page.goto('https://testautomationpractice.blogspot.com/');

    page.once('dialog', async dialog => {
        console.log(dialog.message());
        await dialog.accept();
    });

    await page.getByRole('button', { name: 'Popup Windows' }).click();

});

test.skip('Drag and Drop', async ({ page }) => {

    await page.goto('https://testautomationpractice.blogspot.com/');

    const source = page.locator('#draggable');
    const target = page.locator('#droppable');

    await source.dragTo(target);

    await expect(target).toHaveText('Dropped!');
    await page.waitForTimeout(2000);

});


test('Drag and Drop test', async ({ page }) => {

    await page.goto('https://testautomationpractice.blogspot.com/');

    const source = page.locator('#draggable');
    const target = page.locator('#drable');

    await test.step('Perform drag and drop', async () => {
        await source.dragTo(target);
    });

    await test.step('Validate drop result', async () => {
        try {
            const actualText = await target.textContent();
            console.log('Actual text:', actualText);

            await expect(target).toHaveText('Dropped!');

        } catch (error) {
            console.error('Drop validation failed');
            await page.screenshot({ path: 'error-drag.png', fullPage: true });
            throw error;
        }
    });
});

