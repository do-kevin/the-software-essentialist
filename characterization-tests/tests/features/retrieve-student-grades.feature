Feature: Retrieve Student's Grades 

  As a student
    I want to see all my grades
    So that I know what to prioritize on.

  Scenario: Successfully see a list of grades
    Given that my teacher graded multiple assignments 
    When I send a request to see them
    Then I should see a list of my assgnments with a grade on them.
