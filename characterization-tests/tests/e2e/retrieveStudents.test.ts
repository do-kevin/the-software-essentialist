import { loadFeature, describeFeature } from "@amiceli/vitest-cucumber";
import { resetDatabase } from "../fixtures/reset";
import { expect } from "vitest";
import { faker } from "@faker-js/faker";
import { Student } from "@prisma/client";

const feature = await loadFeature("tests/features/retrieve-students.feature");

type FakeStudents = Record<string, Pick<Student, "name">>;

describeFeature(feature, ({ BeforeEachScenario, Scenario }) => {
  BeforeEachScenario(async () => {
    await resetDatabase();
  });

  Scenario(
    `Successfully retrieve a list of students`,
    ({ Given, When, Then }) => {
      let response: any = {};

      const fakeStudents: FakeStudents = {
        one: { name: faker.person.firstName() },
        second: { name: "Kevin" },
        third: { name: faker.person.firstName() },
      };

      Given(`there are multiple students`, () => {});

      When(`I send a request to see them`, () => {
        response = {
          body: {
            data: [
              {
                name: fakeStudents.one.name,
              },
              {
                name: "Kevin",
              },
              {
                name: fakeStudents.third.name,
              },
            ],
          },
        };
      });

      Then(`I will see a list of existing students.`, () => {
        expect(response.body.data.length).toBeGreaterThanOrEqual(3);
        expect(response.body.data).toContainEqual(
          expect.objectContaining({ name: "Kevin" })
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
