const LoginPage = require('../pageobjects/LoginPage');

class LoginAction {
    constructor(driver) {
        this.page = new LoginPage(driver);
    }

    async openLogin() {
        await this.page.open();
    }

    async loginSuccess() {
        await this.page.inputUsername('standard_user');
        await this.page.inputPassword('secret_sauce');
        await this.page.clickLogin();
    }

    async loginInvalidUsername() {
        await this.page.inputUsername('invalid_user');
        await this.page.inputPassword('secret_sauce');
        await this.page.clickLogin();
    }

    async loginWrongPassword() {
        await this.page.inputUsername('standard_user');
        await this.page.inputPassword('wrong_password');
        await this.page.clickLogin();
    }

    async loginLockedUser() {
        await this.page.inputUsername('locked_out_user');
        await this.page.inputPassword('secret_sauce');
        await this.page.clickLogin();
    }

    async getErrorMessage() {
        return await this.page.getError();
    }
}

module.exports = LoginAction;