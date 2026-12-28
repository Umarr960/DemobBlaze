import { BaseLibrary } from '../BaseLibrary/BaseLibrary.js';

export class LoginPage extends BaseLibrary {

    constructor(page) {

        super(page);

        // Username locator
        this.username = page.locator('#user-name');

        // Password locator
        this.password = page.locator('#password');

        // Login button locator
        this.loginButton = page.locator('#login-button');

        // Products page title
        this.productsTitle = page.locator('.title');

        // Error message locator
        this.errorMessage = page.locator('[data-test="error"]');

    }

}