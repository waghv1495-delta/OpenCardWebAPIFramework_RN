import { log, meta, testData } from 'reporting-labs';
import { test, expect } from '../src/fixtures/pagefixtures';
import { LoginPage } from '../src/pages/LoginPage';
import { CsvHelper } from '../src/utils/CsvHelper';
import { ExcelHelper } from '../src/utils/ExcelHelper';
import { JsonHelper } from '../src/utils/JsonHelper';
import * as allure from "allure-js-commons"

// Hooks
test.beforeEach(async ({ loginPage }) => {
    await loginPage.goToLoginPage();
});


test('@smoke login page title test', async ({ loginPage }) => {
    meta({ priority: 'P2', severity: 'minor', owner: 'wagh', story: 'US101', epic: 'ep300', feature: 'F30', issue: 'bug34' });


    //let PageTitle = await loginPage.getLoginPageTitle();  // we are using this from loginpage.ts not we have commented it and using generic menthod from basepage
    let PageTitle = await loginPage.getPageTitle() // this method is coming from basepage
    console.log('Login Page Title:', PageTitle);

    await log('Login Page Title:', PageTitle); // this is for print will be using in reporting lab report

    expect(PageTitle).toBe('Account Login');
});

test('@regression forgot pwd link exist test', async ({ loginPage }) => {
    meta({ priority: 'P1', severity: 'minor', owner: 'rohit', story: 'US102', epic: 'ep300', feature: 'F31', issue: 'bug35' });

    expect(await loginPage.isforgottenPwdLinkExist()).toBeTruthy();
});

test('@regression user is able to login to app', async ({ loginPage, homePage }) => {
    meta({ priority: 'P1', severity: 'blocker', owner: 'manish', story: 'US103', epic: 'ep300', feature: 'F32', issue: 'bug36' });
    await testData({ username: process.env.BASE_USERNAME!, password: process.env.BASE_PASSWORD! }, 'login')

    await allure.suite("Login Tests");
    await allure.severity("critical");
    await allure.feature("Authentication");
    await allure.story("Valid Login");
    await allure.description("Verify user can login with valid credentials");


    //await loginPage.doLogin(process.env.BASE_USERNAME!,process.env.BASE_PASSWORD!); adding this line to allure report step
    await allure.step("Login with valid creds", async () => {
        await loginPage.doLogin(process.env.BASE_USERNAME!, process.env.BASE_PASSWORD!);
    });
    //expect.soft(await homePage.isLogoutLinkExist()).toBeTruthy();         adding this line to allure report step
    //expect.soft(await homePage.gotoHompageTitle()).toBe('My Account');    adding this line to allure report step

    await allure.step("Verify logout link is visible", async () => {
        expect.soft(await homePage.isLogoutLinkExist()).toBeTruthy();
    });

    await allure.step("Verify home page title link is visible", async () => {
        expect.soft(await homePage.gotoHompageTitle()).toBe('My Account');
    });

});

// DD0 : using data from fixtures: sequence run ...

// test(`login to app with invalid credentials with fixture data`, async ({ loginPage, testData }) => {
//     for (let row of testData) {
//     await loginPage.doLogin(row.username, row.password);
//     expect(await loginPage.inInvalidLoginErrorDisplayed()).toBeTruthy();
//     }
// });


// DD1 : read csv data directly from CSV file and loop the test method row wise ...
let testCSVData = CsvHelper.readCsv('src/testdata/logindata.csv');
for (let row of testCSVData) {
    test(`@regression login to app with invalid credentials- ${row.username} - ${row.password}`, async ({ loginPage, homePage }) => {

        meta({ priority: 'P2', severity: 'major', owner: 'ajit', story: 'US101', epic: 'ep301', feature: 'F33', issue: 'bug37' });
        testData(testCSVData, 'Invalid login data');


        await loginPage.doLogin(row.username, row.password);
        expect(await loginPage.inInvalidLoginErrorDisplayed()).toBeTruthy();
    });
}

// DD2 : read xlsx data directly from EXCEL file and loop the test method row wise ...
let testExcelData = ExcelHelper.readExcel('src/testdata/opencarttestdata.xlsx', 'login');

for (let row of testExcelData) {
    test(`@regression login to app with invalid credentials with excel data- ${row.username} - ${row.password}`, async ({ loginPage, homePage }) => {

        meta({ priority: 'P2', severity: 'major', owner: 'ajit', story: 'US101', epic: 'ep301', feature: 'F33', issue: 'bug37' });
        await testData(testExcelData, 'Invalid login data');

        await loginPage.doLogin(row.username, row.password);
        expect(await loginPage.inInvalidLoginErrorDisplayed()).toBeTruthy();
    });

}

// DD3 : read json data directly from json file and loop the test method row wise ...
let testJsonData = JsonHelper.readJson('src/testdata/logindata.json');
for (let row of testJsonData) {
    test(`@regression login to app with invalid credentials with Json data- ${row.username} - ${row.password}`, async ({ loginPage, homePage }) => {

        meta({ priority: 'P2', severity: 'major', owner: 'ajit', story: 'US101', epic: 'ep301', feature: 'F33', issue: 'bug37' });
        await testData(testJsonData, 'Invalid login data');

        await loginPage.doLogin(row.username, row.password);
        expect(await loginPage.inInvalidLoginErrorDisplayed()).toBeTruthy();
    });

}

//common feature test

test('@smoke App logo exists on Login Page', async ({ basePage }) => {
    expect(await basePage.isLogoVisible()).toBeTruthy();
})

test('@smoke Search Box exists on Login Page', async ({ basePage }) => {
    expect(await basePage.isSearchBoxVisible()).toBeTruthy();
})
test('@smoke Cart exists on Login Page', async ({ basePage }) => {
    expect(await basePage.isCartButtonVisible()).toBeTruthy();
})
test('@smoke Footers exists on Login Page', async ({ basePage }) => {
    expect(await basePage.getPageFootersCount()).toBe(16);
})