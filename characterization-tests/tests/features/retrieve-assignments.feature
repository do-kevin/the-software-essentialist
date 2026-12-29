Feature: Retrieve Assignements 

  As a teacher
    I want to retrieve a list of assignments
    So that I can view their information.

  Scenario: Successfully retrieve a list of assignments
    Given there are multiple assignments
    When I send a request to see them
    Then I will see a list of assignments.

  Scenario: Successfully find an assignment
    Given there are multiple students
    When I send a request to view a specific assignment
    Then I will see that assignment along with information about associated class and student tasks.