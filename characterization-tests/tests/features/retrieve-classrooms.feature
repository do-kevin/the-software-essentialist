Feature: Retrieve Classrooms 

  As an administrator
    I want to retrieve a list of classrooms
    So that I can view details of a classroom.

  Scenario: Successfully retrieve a list of classes
    Given there are multiple classrooms created
    When I send a request to see them
    Then I will see a list of class rooms.

  Scenario: Successfully retrieve a class room 
    Given there are multiple classrooms created
    When I send a request to view a specific class room
    Then I will see that class room's information.