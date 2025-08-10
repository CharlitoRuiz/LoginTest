Feature: Login feature

  Scenario Outline: Login with multiple credentials
    Given I am on the login page
    When I enter username "<username>" and password "<password>"
    Then I should see the message "<expected>"

    Examples:
      | username   | password              | expected                             |
      | tomsmith   | SuperSecretPassword!  | You logged into a secure area!       |
      | carlos     | carlospass            | Your username is invalid!            |