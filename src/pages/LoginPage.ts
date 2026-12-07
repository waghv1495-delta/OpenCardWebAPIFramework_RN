import { Locator, Page } from "@playwright/test";
import {BasePage} from "./BasePage"

export class LoginPage extends BasePage{

     // 1. Private Locator

    private readonly emailId :Locator;
    private readonly password : Locator
    private readonly loginbtn :Locator;
    private readonly forgottenPasswordLink : Locator;
    private readonly loginErrorMessgage : Locator;


    // 2. Constructor of the Page class : init the locators:

    constructor( page:Page){
        super(page);
        this.emailId = page.getByRole('textbox',{name:"E-Mail Address"});
        this.password = page.getByRole('textbox',{name:"Password"});
        this.loginbtn = page.getByRole('button',{name:"Login"});
        this.forgottenPasswordLink = page.getByRole('link',{name:'Forgotten Password'}).first();
        this.loginErrorMessgage = page.locator('.alert.alert-danger.alert-dismissible')
    }



    // 3. Public page actions(methods) / behaviour : encapsulation

    async goToLoginPage():Promise<void> {
        await this.page.goto('opencart/index.php?route=account/login');
    }
    // async getLoginPageTitle():Promise<string>{
    //     return await this.page.title()
    // }
    async isforgottenPwdLinkExist(): Promise<boolean>{
        return await this.forgottenPasswordLink.isVisible();
    }
    async doLogin(username:string,password:string):Promise<void>{
        console.log(`app user creds:${username} - ${password}`);
        await this.emailId.fill(username);
        await this.password.fill(password);
        await this.loginbtn.click();
    }
    async inInvalidLoginErrorDisplayed():Promise<boolean>{
        return await this.loginErrorMessgage.isVisible();

    }

}