import {Page,Locator} from '@playwright/test'

export class FilterByCategory{

    readonly page:Page;
    readonly handtoolsCheckbox:Locator;

    readonly hammerCheckbox:Locator;
    readonly handsawCheckbox:Locator;
    readonly wrenchCheckbox:Locator;
    readonly screwdriverCheckbox:Locator;
    readonly pliersCheckbox:Locator;
    readonly chiselsCheckbox:Locator;
    readonly measuresCheckbox:Locator;

    readonly searchButton:Locator

    constructor(page:Page){
        this.page=page;
        this.handtoolsCheckbox=page.getByRole('checkbox', {name: 'Hand Tools',});
        
        this.hammerCheckbox=page.getByRole('checkbox', {name: 'Hammer',});
        this.handsawCheckbox=page.getByRole('checkbox', {name: 'Hand Saw',});
        this.wrenchCheckbox=page.getByRole('checkbox', {name: 'Wrench',});
        this.screwdriverCheckbox=page.getByRole('checkbox', {name: 'Screwdriver',});
        this.pliersCheckbox=page.getByRole('checkbox', {name: 'Pliers',});
        this.chiselsCheckbox=page.getByRole('checkbox', {name: 'Chisels',});
        this.measuresCheckbox=page.getByRole('checkbox', {name: 'Measures',});   
               
        this.searchButton=page.locator('[data-test="search-submit"]');
        

    }

    async gotoHomePage(){
        await this.page.goto('https://practicesoftwaretesting.com/')
    }

    async tickHandtools(){
        await this.handtoolsCheckbox.check();
        
    }
}