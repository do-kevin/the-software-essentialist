Feature: Retrieve Student Assignments 

  As a student
    I want to see all my assignments
    So that work on them and submit them on time.

  Scenario: Successfully see a list of student assignments
    Given that my teacher created multiple assignments 
    And assigned them to me
    When I send a request to see them
    Then I will see a list of my assignments.
