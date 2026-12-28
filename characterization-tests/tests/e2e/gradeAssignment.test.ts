import { loadFeature, describeFeature } from "@amiceli/vitest-cucumber";
import request from "supertest";
import { expect } from "vitest";
import { app } from "../../src/index";
import { resetDatabase } from "../fixtures/reset";
import { StudentAssignment } from "@prisma/client";
import { ClassroomBuilder } from "../fixtures/builders/classroomBuilder";
import {
  aClassroom,
  anAssignment,
  anEnrolledStudent,
  aStudent,
  aStudentAssigment,
} from "../fixtures/builders";
const feature = await loadFeature("tests/features/grade-assignment.feature");

describeFeature(feature, ({ BeforeEachScenario, Scenario }) => {
  BeforeEachScenario(async () => {
    await resetDatabase();
  });

  Scenario(`Successfully grade student assignment`, ({ Given, When, Then }) => {
    Given(`there is a submitted student assignment`, () => {});

    When(`I send a request to set a grade on it`, () => {});

    Then(`the student will see the grade from their assignment.`, () => {
      expect(response.body.data.id).toBe(studentAssignment.id);
      expect(response.body.data.grade).toBe("B");
    });
  });
});
