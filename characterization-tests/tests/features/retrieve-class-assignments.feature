Feature: Retrieve Class Room's Assignments 

  As a teacher
    I want to retrieve a class room's list of assignmnents
    So that I can see what assignments have been made for the specific class.

  Scenario: Successfully retrieve a class room's  list of assignments
    Given there is already a class room that has assignments
    When I send a request to see the assignments
    Then I will see a list of assignments made for the class.