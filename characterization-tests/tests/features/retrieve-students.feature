Feature: Retrieve Students 

  As an administrator or teacher
    I want to retrieve a list of students
    So that I can view their detail(s).

  Scenario: Successfully retrieve a list of students
    Given there are multiple students
    When I send a request to see them
    Then I will see a list of existing students.

  Scenario: Successfully find a student 
    Given there are multiple students
    When I send a request to view a specific student
    Then I will see that student's information.