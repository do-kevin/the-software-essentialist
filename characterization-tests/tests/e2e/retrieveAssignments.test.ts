import { loadFeature, describeFeature } from "@amiceli/vitest-cucumber";
import { resetDatabase } from "../fixtures/reset";
import { ClassroomBuilder } from "../fixtures/builders/classroomBuilder";
import { Assignment, Class } from "@prisma/client";
import request from "supertest";
import { server } from "../../src/bootstrap";
import { expect } from "vitest";
import { faker } from "@faker-js/faker";
import { AssignmentBuilder } from "../fixtures/builders/assignmentBuilder";

const feature = await loadFeature(
  "tests/features/retrieve-assignments.feature"
);

describeFeature(feature, ({ BeforeEachScenario, Scenario }) => {
  BeforeEachScenario(async () => {
    await resetDatabase();
  });

  Scenario(
    `Successfully retrieve a list of assignments`,
    ({ Given, When, Then }) => {
      let response: any = {};
      const targetAssignmentName = "Calculus I: Lesson 1";
      let classroom: Class;
      let requestBody: Partial<Pick<Assignment, "classId">>;

      Given(`there are multiple assignments`, async () => {
        classroom = await new ClassroomBuilder().withName("Math").build();

        requestBody = {
          classId: classroom.id,
        };

        await Promise.all([
          new AssignmentBuilder()
            .withClassId(classroom.id)
            .withTitle(faker.book.title())
            .build(),
          new AssignmentBuilder()
            .withClassId(classroom.id)
            .withTitle(targetAssignmentName)
            .build(),
          new AssignmentBuilder()
            .withClassId(classroom.id)
            .withTitle(faker.book.title())
            .build(),
        ]);
      });

      When(`I send a request to see them`, async () => {
        response = await request(server.app)
          .get("/assignments")
          .send(requestBody);
      });

      Then(`I will see a list of assignments.`, () => {
        expect(response.body.data.length).toEqual(3);
        expect(response.body.data).toContainEqual(
          expect.objectContaining({
            title: targetAssignmentName,
            class: {
              id: classroom.id,
              name: classroom.name,
            },
          })
        );
      });
    }
  );

  Scenario(`Successfully find an assignment`, ({ Given, When, Then }) => {
    let response: any = {};
    let targetAssignment: Assignment;
    let classroom: Class;
    let requestBody: Partial<Pick<Assignment, "classId">>;

    Given(`there are multiple students`, async () => {
      classroom = await new ClassroomBuilder().withName("Math").build();
      targetAssignment = await new AssignmentBuilder()
        .withClassId(classroom.id)
        .withTitle("Calculus II: Lesson 2")
        .build();
    });

    When(`I send a request to view a specific assignment`, async () => {
      response = await request(server.app).get(
        `/assignments/${targetAssignment.id}`
      );
    });
    Then(
      `I will see that assignment along with information about associated class and student tasks.`,
      async () => {
        expect(response.body.data.id).toBe(targetAssignment.id);
        expect(response.body.data.title).toBe("Calculus II: Lesson 2");
        expect(response.body.data.class.id).toBe(classroom.id);
        expect(response.body.data.class.name).toBe(classroom.name);
      }
    );
  });
});
