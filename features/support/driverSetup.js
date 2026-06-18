require("dotenv").config({ quiet: true });
const { Builder } = require("selenium-webdriver");

const LT_USERNAME = process.env.LT_USERNAME;
const LT_ACCESS_KEY = process.env.LT_ACCESS_KEY;
const LT_HUB_URL = `https://${LT_USERNAME}:${LT_ACCESS_KEY}@hub.lambdatest.com/wd/hub`;

function buildCapabilities(testName) {
  return {
    browserName: "Chrome",
    browserVersion: "latest",
    "LT:Options": {
      platform: "Windows 10",
      build: "WebdriverJS Cucumber Title Verification updated-1",
      name: testName,
      project: "Webdriver-cucumber-repo",
      w3c: true,
      network: false,
      visual: false,
      video: true,
      console: true
    }
  };
}

async function createDriver(testName) {
  return new Builder()
    .usingServer(LT_HUB_URL)
    .withCapabilities(buildCapabilities(testName))
    .build();
}

module.exports = { createDriver, buildCapabilities, LT_HUB_URL };
