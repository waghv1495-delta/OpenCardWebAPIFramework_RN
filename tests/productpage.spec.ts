import { test, expect } from '../src/fixtures/pagefixtures';
import { ProductInfoPage } from '../src/pages/ProductInfoPage';
import { SearchResultsPage } from '../src/pages/SearchResultsPage';


test.beforeEach(async ({ loginPage }) => {

    await loginPage.goToLoginPage();
    await loginPage.doLogin(process.env.BASE_USERNAME!, process.env.BASE_PASSWORD!)

})

test('@smoke verify product header', async ({ homePage, searchResultsPage, productInfoPage, page }) => {
    await homePage.doSearch('macbook');
    await searchResultsPage.selectProduct('MacBook Pro');
    expect(await productInfoPage.getProductHeader()).toBe('MacBook Pro');
    await page.pause();

})

test('@regression verify prodcut image count', async ({ homePage, searchResultsPage, productInfoPage, page }) => {
    await homePage.doSearch('macbook');
    await searchResultsPage.selectProduct('MacBook Pro');
    expect(await productInfoPage.getProductImagesCount()).toBe(4);
    await page.pause();
})
test('@regression verify prodcut imnformation/data', async ({ homePage, searchResultsPage, productInfoPage, page }) => {
    await homePage.doSearch('macbook');
    await searchResultsPage.selectProduct('MacBook Pro');

    let actualProdcutInfoMap = await productInfoPage.getProductInfo();
    console.log('Actual Product Deatisl :', actualProdcutInfoMap);

    expect.soft(actualProdcutInfoMap.get('prodcutheader')).toBe('MacBook Pro');
    expect.soft(actualProdcutInfoMap.get('productimagecount')).toBe(4);

    expect.soft(actualProdcutInfoMap.get('Brand')).toBe('Apple');
    expect.soft(actualProdcutInfoMap.get('Product Code')).toBe('Product 18');
    expect.soft(actualProdcutInfoMap.get('Reward Points')).toBe('800');
    expect.soft(actualProdcutInfoMap.get('Availability')).toBe('Out Of Stock');

    expect.soft(actualProdcutInfoMap.get('prodcutprice')).toBe('$2,000.00');
    expect.soft(actualProdcutInfoMap.get('extaxprice')).toBe('$2,000.00');
})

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