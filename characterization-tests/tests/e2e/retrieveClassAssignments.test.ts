import { loadFeature, describeFeature } from "@amiceli/vitest-cucumber";
import { resetDatabase } from "../fixtures/reset";
import { ClassroomBuilder } from "../fixtures/builders/classroomBuilder";
import { Assignment, Class } from "@prisma/client";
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
      Given(
        `there is already a class room that has assignments`,
        async () => {}
      );

      When(`I send a request to see the assignments`, async () => {});

      Then(`I will see a list of assignments made for the class.`, async () => {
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
