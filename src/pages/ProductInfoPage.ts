import { BasePage } from "./BasePage";
import { Locator, Page } from "@playwright/test"

export class ProductInfoPage extends BasePage {

    // private locator

    private readonly productImages: Locator;
   private readonly header: Locator;
private readonly productPricing: Locator;
private readonly productMetaData: Locator;
private productInfoMap: Map<string,string|number>;

     // 2. Constructor of the Page class : init the locators:
    constructor(page: Page) {
        super(page)
        this.productImages = page.locator('div#content li img')
        this.header = page.getByRole('heading',{name:'MacBook Pro',level:1})
this.productMetaData = page.locator('div#content ul.list-unstyled:nth-of-type(1) li')
this.productPricing = page.locator('div#content ul.list-unstyled:nth-of-type(2) li')
this.productInfoMap = new Map<string,string|number>;

    };
async getProductHeader():Promise<string>{
    return await this.header.innerText();
}
async getProductImagesCount():Promise<number>{
    await this.productImages.first().waitFor({state:'visible'});
 return await this.productImages.count()
}

async getProductInfo():Promise<Map<string,string|number>>{
await this.productInfoMap.set('prodcutheader',await this.getProductHeader());
await this.productInfoMap.set('productimagecount',await this.getProductImagesCount());
await this.getProdcutMetaData();
await this.getProdcutPriceData();
return this.productInfoMap;
}
//Brand: Apple
//Product Code: Product 18
//Reward Points: 800
//Availability: Out Of Stock

private async getProdcutMetaData():Promise<void>{
    let metaData = await this.productMetaData.allInnerTexts();
    for (let data of metaData){
        let meta=data.split(':');
        let metaKey = meta[0].trim();
        let metaValue = meta[1].trim();
        this.productInfoMap.set(metaKey,metaValue);
    }
}
// $2,000.00
// Ex Tax: $2,000.00

private async getProdcutPriceData():Promise<void>{
    let priceData = await this.productPricing.allInnerTexts();
let prodcutPrice =priceData[0].trim();
let exTaxPrice =priceData[1].split(':')[1].trim();
this.productInfoMap.set('prodcutprice',prodcutPrice)
this.productInfoMap.set('extaxprice',exTaxPrice)

}


 }



