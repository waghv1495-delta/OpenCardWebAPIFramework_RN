import { BasePage } from "./BasePage";
import { Locator, Page } from "@playwright/test"

export class SearchResultsPage extends BasePage {

    // private locator

    private readonly searchResults: Locator;
   
     // 2. Constructor of the Page class : init the locators:
    constructor(page: Page) {
        super(page)
        this.searchResults = page.locator('div.product-layout')
    };

 async getProductSearchResultsCount():Promise<number>{
    return await this.searchResults.count();

 }
async selectProduct(productName: string): Promise<void>{

    console.log('prodcut name: ', productName)
await this.page.getByRole('link',{name: productName,exact : true}).first().click();
}

}
