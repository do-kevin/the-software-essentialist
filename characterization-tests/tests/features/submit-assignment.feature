Feature: Submit Student Assignment 

  As a student
    I want to turn in my assignment
    So that my teacher can see its submission and details.

  Scenario: Successfully submit student assignment
    Given I have been assigned to an assignment
    When I send a request to submit it
    Then I will see my assignment's status change.
