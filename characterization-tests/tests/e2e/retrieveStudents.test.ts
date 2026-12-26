import { loadFeature, describeFeature } from "@amiceli/vitest-cucumber";
import { resetDatabase } from "../fixtures/reset";
import { expect } from "vitest";
import { faker } from "@faker-js/faker";
import { Student } from "@prisma/client";
import { StudentBuilder } from "../fixtures/builders/studentBuilder";
import request from "supertest";
import { app } from "../../src";

const feature = await loadFeature("tests/features/retrieve-students.feature");

describeFeature(feature, ({ BeforeEachScenario, Scenario }) => {
  BeforeEachScenario(async () => {
    await resetDatabase();
  });

  Scenario(
    `Successfully retrieve a list of students`,
    ({ Given, When, Then }) => {
      let response: any = {};

      const fakeStudent: Pick<Student, "name"> = { name: "Kevin" };

      Given(`there are multiple students`, async () => {
        await Promise.all([
          new StudentBuilder().withRandomDetails().build(),
          new StudentBuilder().withName("Kevin").build(),
          new StudentBuilder().withRandomDetails().build(),
        ]);
      });

      When(`I send a request to see them`, async () => {
        response = await request(app).get("/students");
        console.log("res: ", response.body);
      });

      Then(`I will see a list of existing students.`, () => {
        expect(response.body.data.length).toBeGreaterThanOrEqual(3);
        expect(response.body.data).toContainEqual(
          expect.objectContaining({ name: fakeStudent.name })
        );
      });
    }
  );

  Scenario(`Successfully find a student`, ({ Given, When, Then }) => {
    Given(`there are multiple students`, () => {});
    When(`I send a request to view a specific student`, () => {});
    Then(`I will see that student's information.`, () => {});
  });
});
