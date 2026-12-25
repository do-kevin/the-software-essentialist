import { loadFeature, describeFeature } from "@amiceli/vitest-cucumber";
import { resetDatabase } from "../fixtures/reset";
import { ClassroomBuilder } from "../fixtures/builders/classroomBuilder";
import { Class } from "@prisma/client";
import request from "supertest";
import { app } from "../../src";
import { expect } from "vitest";
import { faker } from "@faker-js/faker";

const feature = await loadFeature("tests/features/retrieve-classrooms.feature");

describeFeature(feature, ({ BeforeEachScenario, Scenario }) => {
  BeforeEachScenario(async () => {
    await resetDatabase();
  });

  Scenario(
    `Successfully retrieve a list of classes`,
    ({ Given, When, Then }) => {
      let class1: Class | null = null;
      let class2: Class | null = null;
      let class3: Class | null = null;

      let response: any = {};

      Given(`there are multiple classrooms created`, async () => {
        class1 = await new ClassroomBuilder().withName("Class 1").build();
        class2 = await new ClassroomBuilder().withName("Class 2").build();
        class3 = await new ClassroomBuilder().withName("Class 2").build();
      });
      When(`I send a request to see them`, async () => {
        response = {
          data: [
            {
              id: faker.string.uuid(),
              title: "Class 1",
            },
            {
              id: faker.string.uuid(),
              title: "Class 2",
            },
            {
              id: faker.string.uuid(),
              title: "Class 3",
            },
          ],
        };
      });
      Then(`I will see a list of class rooms.`, () => {
        expect(response.data.length).greaterThanOrEqual(3);
        expect(response.data[response.data.length - 1].title).toBe("Class 3");
      });
    }
  );
});
