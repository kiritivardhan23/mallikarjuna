

Feature: Login OrangeHRM

  Scenario: Verify Login OrangeHRM
  
    Given Open the webkit browser
    And navigate the application
    When enter the Username
    And enter the Password
    When user click the Login button
    Then verify the welcome page
    When click on logout
    And close the browser


    