import { Page, Locator, expect } from '@playwright/test';
import { UserData } from '../types/userDataTypes';

export class FormPage {

    private page: Page;

    nameInput!: Locator;
    emailInput!: Locator;
    phoneInput!: Locator;
    addressInput!: Locator;
    genderMale!: Locator;
    genderFemale!: Locator;
    countrySelect!: Locator;
    colourInput: Locator;
    date1Input: Locator;
    date2Input: Locator;
    dayCalenderInput: Locator;
    monthdropdown: Locator;
    yearDropdown: Locator;
    singleUpload: Locator;
    singleUploadButton: Locator;
    multiupload: Locator;
    multiuploadButton: Locator;

    tableValidation: Locator;




    constructor(page: Page) {

        this.page = page;
        this.nameInput = page.getByRole('textbox', { name: /Name/i });
        // this.nameInput = page.getByLabel('Name');
        this.emailInput = page.getByRole('textbox', { name: /Email/i });
        this.phoneInput = page.getByRole('textbox', { name: /Phone/i });
        this.addressInput = page.locator('#textarea');
        this.genderMale = page.getByRole('radio', { name: 'Male', exact: true });
        this.genderFemale = page.getByRole('radio', { name: 'Female' });
        this.countrySelect = page.locator('#country');
        this.colourInput = page.locator('#colors');

        this.date1Input = page.locator('#datepicker');
        this.date2Input = page.locator('#txtDate');

        this.monthdropdown = page.locator('.ui-datepicker-month');
        this.yearDropdown = page.locator('.ui-datepicker-year');
        this.dayCalenderInput = page.locator('.ui-datepicker-calendar');


        //upload file

        this.singleUpload = page.locator('#singleFileInput');
        this.singleUploadButton = page.getByRole('button', { name: 'Upload Single File' });


        this.multiupload = page.locator('#multipleFilesInput');
        this.multiuploadButton = page.getByRole('button', { name: 'Upload Multiple Files' });


        this.tableValidation = this.page.locator('#taskTable').filter(({ hasText: 'Firefox' }));
    }

    async navigate(url: string) {
        await this.page.goto(url);
    }

    async fillForm(data: UserData) {

        await this.nameInput.fill(data.name);


        await this.emailInput.fill(data.email);
        await this.phoneInput.fill(data.phone);
        await this.addressInput.fill(data.address);



        if (data.gender === 'Male') {
            await this.genderMale.check();
        } else {
            await this.genderFemale.check();
        }


        const daysArray = data.days;

        console.log('days array is ==>', daysArray);
        for (const day of daysArray) {
            console.log('day is===>', day);
            await this.page.getByLabel(day).check();
        }

        await this.countrySelect.selectOption({ label: data.country });


        if (data.colour) {

            await this.colourInput.selectOption({ label: data.colour });
        }


        if (data.date1) {

            await this.date1Input.fill(data.date1);
        }



        if (data.date2) {
            await this.selectDatefromCalender(
                data.date2.month,
                data.date2.year,
                data.date2.day
            );
        }


        if (data.singlefile) {

            await this.singleUpload.setInputFiles(data.singlefile);
            await this.singleUploadButton.click();
        }



        if (data.multifile) {

            await this.multiupload.setInputFiles(data.multifile);
            await this.multiuploadButton.click();
        }

        if (data.tablevalidation) {

            await this.validateTableValue(data.tablevalidation);

        }
        await this.page.waitForTimeout(10000);

    }



    async selectDatefromCalender(month: string, year: string, day: string) {

        await this.date2Input.click();

        await expect(this.dayCalenderInput).toBeVisible();

        await this.monthdropdown.selectOption({ label: month });

        await this.yearDropdown.selectOption({ label: year });

        await this.dayCalenderInput.locator(`a[data-date="${day}"]`).click();

    }

    async validateTableValue(expectedRow: string) {

        const expectedValues = expectedRow
            .split('|')
            .map(v => v.trim());

        const row = this.page
            .locator('#taskTable tr')
            .filter({ hasText: expectedValues[0] });

        await expect(row).toBeVisible();

        const cells = await row.locator('td').allTextContents();

        console.log('Actual row cells:', cells);

        // Validate only first column strictly
        expect(cells[0]).toContain(expectedValues[0]);

        // Validate remaining columns are present (not empty)
        for (let i = 1; i < cells.length; i++) {
            expect(cells[i]).not.toBe('');
        }
    }


}


