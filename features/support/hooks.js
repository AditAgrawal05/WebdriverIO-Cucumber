const { Before, After } = require("@cucumber/cucumber");
const { createDriver } = require("./driverSetup");

Before(async function (scenario) {
  const navigateStep = scenario.pickle.steps.find((step) =>
    step.text.startsWith("I navigate to")
  );
  const urlMatch = navigateStep && navigateStep.text.match(/"([^"]+)"/);
  const testName = urlMatch ? urlMatch[1] : scenario.pickle.name;

  this.driver = await createDriver(testName);
});

After(async function () {
  await this.driver.quit();
});
