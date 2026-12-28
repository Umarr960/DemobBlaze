import { LoginPage } from '../PageObject/LoginPage.js';

export class LoginAction extends LoginPage {

    constructor(page) {

        super(page);

    }

    // Enter username
    async enterUsername(username) {

        await this.username.fill(username);

    }

    // Enter password
    async enterPassword(password) {

        await this.password.fill(password);

    }

    // Click login button
    async clickLoginButton() {
         
              
        await this.loginButton.click();
        
      //  test.setTimeout(40000);
    }

    
    async loginToApplication(username, password) {

        await this.enterUsername(username);

        await this.enterPassword(password);

        await this.clickLoginButton();

    }

    // Get error message
    async getLoginErrorMessage() {

        return await this.errorMessage.textContent();

    }

}