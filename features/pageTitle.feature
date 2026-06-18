Feature: Verify page titles for multiple websites

  Scenario Outline: Validate the title of a website
    Given I navigate to "<url>"
    When I get the page title
    Then the page title should contain "<expectedTitle>"

    Examples:
      | url                          | expectedTitle        |
      | https://www.google.com       | Google                |
      | https://www.wikipedia.org    | Wikipedia             |
      | https://www.github.com       | GitHub                |
      | https://www.bing.com         | Bing                  |
      | https://www.amazon.com       | Amazon                |
      | https://www.duckduckgo.com   | DuckDuckGo            |
      | https://www.lambdatest.com   | LambdaTest            |
      | https://www.nytimes.com      | New York Times        |
      | https://www.bbc.com          | BBC                   |
      | https://www.python.org       | Python                |
