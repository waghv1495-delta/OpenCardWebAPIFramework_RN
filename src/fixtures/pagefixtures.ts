import {test as baseTest} from "@playwright/test";
import{BasePage} from "../pages/BasePage";
import{LoginPage} from "../pages/LoginPage";
import{HomePage} from "../pages/HomePage" ;
import { SearchResultsPage } from "../pages/SearchResultsPage";
import { ProductInfoPage } from "../pages/ProductInfoPage";

// adding the page type in pageFixtures 
type pageFixtures ={

    basePage : BasePage,
    loginPage : LoginPage,
    homePage : HomePage,
    searchResultsPage: SearchResultsPage,
    productInfoPage: ProductInfoPage
};

// extend the playwright test : using baseTest.extend :inhertence

export let test = baseTest.extend<pageFixtures>({

    basePage : async({page},use)=>{
let basePage = new BasePage(page);
await use(basePage);
    },

    homePage : async({page},use)=>{
        let homePage= new HomePage(page);
        use(homePage);
    },

    loginPage: async({page},use)=>{
        let loginPage =new LoginPage(page);
        use(loginPage);
    },
    
    searchResultsPage: async({page},use)=>{
        let searchResultsPage =new SearchResultsPage(page);
        use(searchResultsPage);
    },
 productInfoPage: async({page},use)=>{
        let productInfoPage =new ProductInfoPage(page);
        use(productInfoPage);
    },


});

export{expect} from "@playwright/test";
