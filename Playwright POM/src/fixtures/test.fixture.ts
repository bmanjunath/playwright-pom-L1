import {test as base} from '@playwright/test';
import { FormHelper } from '../helpers/form.helper';
import { FormPage } from '../pages/form';

export type MyFixtures = {

    formPage: FormPage;

    formHelper: FormHelper;

};

export const test = base.extend<MyFixtures & {formPage: FormPage}>({

formPage: async ({page}, use) =>{

    const formPage = new FormPage(page);
    await use(formPage);
},

formHelper: async ({formPage}, use) =>{

    const formHelper = new FormHelper(formPage);
    await use(formHelper);

}

});

export {expect} from '@playwright/test';


