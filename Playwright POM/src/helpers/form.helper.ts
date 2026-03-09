import { FormPage } from "../pages/form";
import { UserData } from "../types/userDataTypes";
import { ENV } from "../utils/loadEnv";

export class FormHelper {

    constructor(private formPage: FormPage) {

    }

    async fillFormFromHelper(user: UserData) {

        await this.formPage.navigate(ENV.base_url);

        await this.formPage.fillForm(user);
        
    

    }
}
