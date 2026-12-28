export class BaseLibrary {

    constructor(page) {

        this.page = page;

    }

    // Launch application
    async launchApplication(url) {

        await this.page.goto(url);

    }

    // Get page title
    async getPageTitle() {

        return await this.page.title();

    }

    // Get current URL
    async getCurrentURL() {

        return this.page.url();

    }

}