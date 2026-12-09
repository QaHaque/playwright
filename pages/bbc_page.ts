import { Page, Locator } from "@playwright/test";
;

export class bbchelp{

    constructor(private page: Page){}

    async clickElements(selector: string){
        await this.page.locator(selector).click();
    }
    async sendtext(selector: string, text: string){
        await this.page.locator(selector).click();
    }


}