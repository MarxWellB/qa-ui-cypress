const { Builder, By, until } = require('selenium-webdriver');
const { expect } = require('chai');

describe('Selenium - Login (SauceDemo)', function () {
  this.timeout(60000);
  let driver;

  before(async () => {
    driver = await new Builder().forBrowser('chrome').build();
  });

  after(async () => {
    await driver.quit();
  });

  it('logs in with valid credentials', async () => {
    await driver.get('https://www.saucedemo.com/');
    await driver.findElement(By.css('[data-test="username"]')).sendKeys('standard_user');
    await driver.findElement(By.css('[data-test="password"]')).sendKeys('secret_sauce');
    await driver.findElement(By.css('[data-test="login-button"]')).click();

    await driver.wait(until.urlContains('/inventory.html'), 5000);
    const title = await driver.findElement(By.css('.title')).getText();
    expect(title).to.include('Products');
  });
});
