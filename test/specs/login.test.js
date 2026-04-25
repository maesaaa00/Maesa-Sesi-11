const { Builder, until } = require('selenium-webdriver');
const assert = require('assert');
const LoginAction = require('../actions/login.action');
const { compareScreenshot } = require('../../utilities/visual.helper');
console.log(compareScreenshot);

describe('Login Test (POM + Actions + Visual)', function () {
    this.timeout(60000);

    let driver;
    let login;

    before(async function () {
        driver = await new Builder().forBrowser('MicrosoftEdge').build();
        login = new LoginAction(driver);
    });

    beforeEach(async function () {
        await login.openLogin();
    });

    after(async function () {
        await driver.quit();
    });

    
    it('Login berhasil', async function () {
        await login.loginSuccess();

        await driver.wait(until.urlContains('inventory'), 5000);
        let url = await driver.getCurrentUrl();

        assert.ok(url.includes('inventory'));
        await compareScreenshot(driver, 'login-success');
    });

    
    it('Login gagal - invalid username', async function () {
        await login.loginInvalidUsername();

        let error = await login.getErrorMessage();
        assert.ok(error.includes('Username and password'));

        await compareScreenshot(driver, 'invalid-username');
    });

    
    it('Login gagal - wrong password', async function () {
        await login.loginWrongPassword();

        let error = await login.getErrorMessage();
        assert.ok(error.includes('Username and password'));

        await compareScreenshot(driver, 'wrong-password');
    });

    
    it('Login gagal - locked_out_user', async function () {
        await login.loginLockedUser();

        let error = await login.getErrorMessage();
        assert.ok(error.includes('locked out'));

        await compareScreenshot(driver, 'locked-user');
    });
});