const { By } = require('selenium-webdriver');

class LoginPage {
    constructor(driver) {
        this.driver = driver;
        this.username = By.id('user-name');
        this.password = By.id('password');
        this.loginBtn = By.id('login-button');
        this.error = By.css('[data-test="error"]');
    }

    async open() {
        await this.driver.get('https://www.saucedemo.com/');
    }

    async inputUsername(user) {
        await this.driver.findElement(this.username).sendKeys(user);
    }

    async inputPassword(pass) {
        await this.driver.findElement(this.password).sendKeys(pass);
    }

    async clickLogin() {
        await this.driver.findElement(this.loginBtn).click();
    }

    async getError() {
        return await this.driver.findElement(this.error).getText();
    }
}

module.exports = LoginPage;