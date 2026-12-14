import { test, expect } from '../src/fixtures/pagefixtures';
import { SearchResultsPage } from '../src/pages/SearchResultsPage';
import { CsvHelper } from '../src/utils/CsvHelper';



test.beforeEach(async ({ loginPage }) => {

    await loginPage.goToLoginPage();
    await loginPage.doLogin(process.env.BASE_USERNAME!, process.env.BASE_PASSWORD!)

})

// Data provider executiona and validation
let productdata =CsvHelper.readCsv('src/testdata/product.csv');
for( let row of productdata){
test(`@regression verify search results count -${row.searchkey} -${row.prodcutname}`, async ({ homePage, searchResultsPage }) => {
    await homePage.doSearch(row.searchkey);
    let actResultCount = await searchResultsPage.getProductSearchResultsCount();
    console.log('search result count: ', actResultCount);
    expect(actResultCount).toBe(Number(row.resultcount));
});
}

// same Test case using data driven keepning for understanding
// test('verify search', async ({ homePage, searchResultsPage }) => {

//     await homePage.doSearch('macbook');
//     let resultCount = await searchResultsPage.getProductSearchResultsCount();
//     console.log('search result count: ', resultCount);
//     expect(resultCount).toBe(3);
// }) 

for (let row of productdata){
test (`@smoke verify user is able to land on the product page -${row.searchkey} -${row.prodcutname}`, async ({homePage,searchResultsPage,page})=>{
await homePage.doSearch(row.searchkey);
await searchResultsPage.selectProduct(row.productname);
expect(await page.title()).toBe(row.productname);
})
}


//common feature test

test('App logo exists on Login Page',async({basePage})=>{
expect(await basePage.isLogoVisible()).toBeTruthy();
})

test('Search Box exists on Login Page',async({basePage})=>{
expect(await basePage.isSearchBoxVisible()).toBeTruthy();
})
test('Cart exists on Login Page',async({basePage})=>{
expect(await basePage.isCartButtonVisible()).toBeTruthy();
})
test('Footers exists on Login Page',async({basePage})=>{
expect(await basePage.getPageFootersCount()).toBe(16);
})
