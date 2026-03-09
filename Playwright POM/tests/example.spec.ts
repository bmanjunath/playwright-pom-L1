import {test, expect, Page} from '@playwright/test';


interface User{
  username: string;
  password: string;
  role?: 'admin' | 'user'; // optional ?
}

type LoginSatus = 'SUCCESS' | 'FAILURE';


class BaseTest{
  // navigate to URL
  async openApplication(page: Page){

    await page.goto('https://practicetestautomation.com/practice-test-login/')

    await expect(page).toHaveURL(/practice-test-login/);
  }
// login
  async login(page: Page, user: User): Promise<LoginSatus> {

    await page.fill('#username', user.username);
    await page.fill('#password', user.password);
    await page.click('#submit');

    await page.waitForLoadState('networkidle');

    return 'SUCCESS';

  }
}

abstract class Testcase {

  abstract runtest(page: Page, user: User): Promise<void>;
}


class LoginTest extends BaseTest implements Testcase {

  async runtest(page: Page, user: User): Promise<void> {

    await this.openApplication(page);

   const status = await this.login(page,user);

   console.log('what is the user role which is logged in?:', user.role);

   if(status=== 'SUCCESS'){
    const loginsuccess = page.locator('text=Logged In Successfully');
    await expect(loginsuccess).toBeVisible();
    console.log('Login was successful after the validation')
   }
   else{

    console.log('Login failed');
   }

  }

}

test ('TC_1 - Positive login test', async ({page}) => {

const user: User = {

  username: 'student',
  password: 'Password123',
  role: 'user'
}
 const testFlow = new LoginTest();

 await testFlow.runtest(page,user);


})