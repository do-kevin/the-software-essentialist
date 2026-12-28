import { loadFeature, describeFeature } from "@amiceli/vitest-cucumber";
import request from "supertest";
import { expect } from "vitest";
import { app } from "../../src/index";
import { faker } from "@faker-js/faker";
import { resetDatabase } from "../fixtures/reset";
import { Class } from "@prisma/client";
import { ClassroomBuilder } from "../fixtures/builders/classroomBuilder";

const feature = await loadFeature("tests/features/submit-assignment.feature");

describeFeature(feature, ({ BeforeEachScenario, Scenario }) => {
  BeforeEachScenario(async () => {
    await resetDatabase();
  });

  Scenario(
    `Successfully submit student assignment`,
    ({ Given, When, Then }) => {
      Given(`I have been assigned to an assignment`, () => {});

      When(`I send a request to submit it`, () => {});

      Then(`I will see my assignment's status change.`, () => {
        expect(response.body.data.status).toBe("submitted");
      });
    }
  );
});
