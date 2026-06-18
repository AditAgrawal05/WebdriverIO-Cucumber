const { setWorldConstructor, setDefaultTimeout } = require("@cucumber/cucumber");

setDefaultTimeout(60 * 1000);

class CustomWorld {
  constructor() {
    this.driver = null;
    this.pageTitle = null;
  }
}

setWorldConstructor(CustomWorld);
