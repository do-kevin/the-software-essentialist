import { loadFeature, describeFeature } from "@amiceli/vitest-cucumber";
import { resetDatabase } from "../fixtures/reset";
import { ClassroomBuilder } from "../fixtures/builders/classroomBuilder";
import { Assignment } from "@prisma/client";
import request from "supertest";
import { app } from "../../src";
import { expect } from "vitest";
import { faker } from "@faker-js/faker";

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
      let assignment: Partial<Pick<Assignment, "title">>;

      Given(`there are multiple assignments`, () => {
        assignment = {
          title: faker.commerce.productName(),
        };
      });

      When(`I send a request to see them`, () => {});

      Then(`I will see a list of assignments.`, () => {
        expect(response.body.data.length).toEqual(3);
        expect(response.body.data).toContainEqual(
          expect.objectContaining({ title: assignment.title })
        );
      });
    }
  );

  Scenario(`Successfully find an assignment`, ({ Given, When, Then }) => {
    Given(`there are multiple students`, () => {});
    When(`I send a request to view a specific assignment`, () => {});
    Then(
      `I will see that assignment along with information about associated class and student tasks.`,
      () => {}
    );
  });
});
