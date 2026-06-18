const { Given, When, Then } = require("@cucumber/cucumber");
const assert = require("assert");

Given("I navigate to {string}", async function (url) {
  await this.driver.get(url);
  await this.driver.sleep(5000);
});

When("I get the page title", async function () {
  this.pageTitle = await this.driver.getTitle();
});

Then("the page title should contain {string}", function (expectedTitle) {
  assert.ok(
    this.pageTitle.toLowerCase().includes(expectedTitle.toLowerCase()),
    `Expected title to contain "${expectedTitle}" but got "${this.pageTitle}"`
  );
});
