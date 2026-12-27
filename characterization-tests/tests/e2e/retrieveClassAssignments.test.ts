import { loadFeature, describeFeature } from "@amiceli/vitest-cucumber";
import { resetDatabase } from "../fixtures/reset";
import { ClassroomBuilder } from "../fixtures/builders/classroomBuilder";
import { Assignment, Class, Prisma } from "@prisma/client";
import request from "supertest";
import { app } from "../../src";
import { expect } from "vitest";
import { faker } from "@faker-js/faker";
import { AssignmentBuilder } from "../fixtures/builders/assignmentBuilder";

const feature = await loadFeature(
  "tests/features/retrieve-class-assignments.feature"
);

describeFeature(feature, ({ BeforeEachScenario, Scenario }) => {
  BeforeEachScenario(async () => {
    await resetDatabase();
  });

  Scenario(
    `Successfully retrieve a class room's  list of assignments`,
    ({ Given, When, Then }) => {
      let response: any = {};
      let classroom: Class;
      let assignment: Prisma.AssignmentGetPayload<{
        include: {
          class: true;
        };
      }>;

      const build = () =>
        new AssignmentBuilder()
          .withClassId(classroom.id)
          .withTitle(faker.book.title())
          .build();

      Given(`there is already a class room that has assignments`, async () => {
        classroom = await new ClassroomBuilder().withName("Math").build();

        const [, , target] = await Promise.all([build(), build(), build()]);

        assignment = target;
      });

      When(`I send a request to see the assignments`, async () => {
        console.log(classroom.id);
        response = await request(app).get(
          `/classes/${classroom.id}/assignments`
        );
      });

      Then(`I will see a list of assignments made for the class.`, async () => {
        console.log("res: ", response.body);
        expect(response.body.data.length).toEqual(3);
        expect(response.body.data).toContainEqual(
          expect.objectContaining({
            title: assignment.title,
            class: {
              id: assignment.class.id,
              name: assignment.class.name,
            },
          })
        );
      });
    }
  );
});
