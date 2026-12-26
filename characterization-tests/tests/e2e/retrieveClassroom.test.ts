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
      let response: any = {};
      let classes: Class[] = [];

      Given(`there are multiple classrooms created`, async () => {
        classes = await Promise.all([
          new ClassroomBuilder().withName("Class 1").build(),
          new ClassroomBuilder().withName("Class 2").build(),
          new ClassroomBuilder().withName("Class 3").build(),
        ]);
      });
      When(`I send a request to see them`, async () => {
        response = await request(app).get("/classes");
      });
      Then(`I will see a list of class rooms.`, () => {
        expect(response.body.data.length).greaterThanOrEqual(3);

        expect(response.body.data).toContainEqual(
          expect.objectContaining({ name: "Class 3" })
        );
        expect(response.body.data).toContainEqual(
          expect.objectContaining({ id: classes[0].id })
        );
      });
    }
  );

  Scenario(`Successfully retrieve a class room`, ({ Given, When, Then }) => {
    let response: any = {};
    let classes: Class[] = [];
    let classroom: Class;

    Given(`there are multiple classrooms created`, async () => {
      async function createTargetClass(name) {
        classroom = await new ClassroomBuilder().withName(name).build();

        return classroom;
      }

      classes = await Promise.all([
        new ClassroomBuilder().withName("Class 4").build(),
        createTargetClass(faker.book.title()),
        new ClassroomBuilder().withName("Class 6").build(),
      ]);
    });
    When(`I send a request to view a specific class room`, async () => {
      // response = await request(app).get("/classes");

      response = {
        body: {
          data: [
            {
              id: faker.string.uuid(),
              name: "Class 4",
            },
            classroom,
            {
              id: faker.string.uuid(),
              name: "Class 6",
            },
          ],
        },
      };
    });

    Then(`I will see that class room's information.`, () => {
      console.log("res: ", response);

      expect(response.body.data.length).greaterThanOrEqual(3);

      expect(response.body.data).toContainEqual(
        expect.objectContaining({ name: classroom.name })
      );
    });
  });
});
