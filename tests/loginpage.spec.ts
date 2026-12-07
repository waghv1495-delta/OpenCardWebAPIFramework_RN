import {test,expect} from '@playwright/test';
import {LoginPage} from '../src/pages/LoginPage';
import {HomePage} from '../src/pages/HomePage';

let loginPage: LoginPage;
let homePage : HomePage;

// Hooks
test.beforeEach(async ({page})=> {
loginPage = new LoginPage(page);
await loginPage.goToLoginPage();
homePage= new HomePage(page);
})

test.skip('login page title test',async ()=> {           // removing page beacuse added it in hooks so here there is no use ,keep it or not doesn't matter
//loginPage = new LoginPage(page);                  // removeing these beacuse we have added in hooks these lines
//await loginPage.goToLoginPage();                  // removeing these beacuse we have added in hooks these lines
let PageTitle = await loginPage.getLoginPageTitle();
console.log('Login Page Title:',  PageTitle);
expect(PageTitle).toBe('Account Login');
});

test.skip('forgot pwd link exist test',async ()=>{
expect (await loginPage.isforgottenPwdLinkExist()).toBeTruthy();
});

test.skip('user is able to login to app',async ()=>{
await loginPage.doLogin('rohit4555@gmail.com','rohit45');
expect.soft(await homePage.isLogoutLinkExist()).toBeTruthy();
expect.soft(await homePage.gotoHompageTitle()).toBe('My Account');
});