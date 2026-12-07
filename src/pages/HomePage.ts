import { BasePage } from "./BasePage";
import { Locator, Page } from "@playwright/test"

export class HomePage extends BasePage {

    // private locator

    private readonly logoutLink: Locator;
    private readonly headers: Locator;
private readonly searchBox: Locator;
private readonly searchIcon: Locator;
     // 2. Constructor of the Page class : init the locators:
    constructor(page: Page) {
        super(page)

        this.logoutLink = page.getByRole('link', { name: 'Logout' })
        this.headers = page.getByRole('heading', { level: 2 })
        this.searchBox1 = page.getByRole('textbox',{name:'Search'})
        this.searchIcon = page.locator('#search button')
    }
    // 3. Public page actions(methods) / behaviour : encapsulation
    async isLogoutLinkExist(): Promise<boolean> {
        return await this.logoutLink.isVisible();
    }
    async getHomePageHeaders(): Promise<string[]> {
        return this.headers.allInnerTexts();
    }

    async gotoHompageTitle():Promise<string>{
        return this.page.title()
    }

    async doSearch(searchkey:string){
console.log('search key', searchkey)
await this.searchBox.fill(searchkey);
await this.searchIcon.click();    
}


}