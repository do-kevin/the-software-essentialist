Feature: Grade Student Assignment 

  As a teacher
    I want to set a grade on my student's assignment
    So that they know how well they performed.

  Scenario: Successfully grade student assignment
    Given there is a submitted student assignment
    When I send a request to set a grade on it
    Then the student will see the grade from their assignment.
