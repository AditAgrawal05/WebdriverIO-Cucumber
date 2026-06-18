# Webdriver-cucumber-repo

WebdriverJS (Selenium WebDriver for Node.js) + Cucumber project that verifies the page title of 10 websites by running real browser sessions on [LambdaTest](https://www.lambdatest.com/).

## How it works

A single feature file uses a `Scenario Outline` with 3 steps, driven by an `Examples` table of 10 URLs:

1. **Given** I navigate to `"<url>"`
2. **When** I get the page title
3. **Then** the page title should contain `"<expectedTitle>"`

Browser session setup and teardown are handled outside the steps, via Cucumber `Before`/`After` hooks:

- `Before` hook creates a remote WebDriver session on LambdaTest before each scenario.
- `After` hook quits that session after each scenario (runs even if a step fails).

## Project structure

```
features/
  pageTitle.feature                 # Scenario Outline + Examples table (10 URLs)
  step_definitions/
    steps.js                        # Given/When/Then step logic only
  support/
    driverSetup.js                  # LambdaTest hub URL, capabilities, createDriver()
    hooks.js                        # Before hook (create driver) / After hook (quit driver)
    world.js                        # Cucumber World + default step timeout
cucumber.js                         # Cucumber-js config (parallel workers, formatter, etc.)
.env                                 # LT_USERNAME / LT_ACCESS_KEY (not committed)
```

## Prerequisites

- Node.js installed
- A [LambdaTest](https://www.lambdatest.com/) account with a Username and Access Key
  (LambdaTest Profile > Account Settings > Password & Security)

## Setup

1. Install dependencies:

   ```
   npm install
   ```

2. Create a `.env` file in the project root with your LambdaTest credentials:

   ```
   LT_USERNAME=your-lambdatest-username
   LT_ACCESS_KEY=your-lambdatest-access-key
   ```

   `.env` is gitignored — never commit real credentials.

## Running the tests

```
npm test
```

This runs `cucumber-js`, which executes all 10 scenarios as remote sessions on LambdaTest.

### Sequential vs. parallel

Parallelism is controlled by the `parallel` value in `cucumber.js`:

- `parallel: 1` — scenarios run one after another.
- `parallel: 10` — all 10 scenarios run at the same time as separate LambdaTest sessions (requires that many concurrent sessions available on your LambdaTest plan).

You can also override it from the command line without touching the config file:

```
npx cucumber-js --parallel 10
```

## Viewing results on LambdaTest

Each session appears on the [LambdaTest Automation Dashboard](https://automation.lambdatest.com/) under the build name `WebdriverJS Cucumber Title Verification updated-1`, with the test name set to the URL being verified. Video and console logs are captured for every session (see capabilities in `features/support/driverSetup.js`).

## Adding or changing URLs

Edit the `Examples` table in `features/pageTitle.feature` — add a `url` / `expectedTitle` row pair for any site you want covered. No code changes are needed.
