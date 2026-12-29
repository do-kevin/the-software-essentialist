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

const feature = await loadFeature(
  "tests/features/retrieve-student-assignments.feature"
);

describeFeature(feature, ({ BeforeEachScenario, Scenario }) => {
  BeforeEachScenario(async () => {
    await resetDatabase();
  });

  Scenario(
    `Successfully see a list of student assignments`,
    ({ Given, When, Then, And }) => {
      Given(`that my teacher created multiple assignments`, () => {});
      And(`assigned them to me`, () => {});
      When(`I send a request to see them`, () => {});
      Then(`I will see a list of my assignments.`, () => {
        expect(response.body.data.length).toBeGreaterThanOrEqual(3);

        expect(
          response.body.data.find((assignment) => {
            return assignment.studentId !== studentAssignment.studentId;
          })
        ).toBeFalsy();

        expect(
          response.body.data.find((assignment) => {
            return assignment.status !== "submitted";
          })
        ).toBeFalsy();
      });
    }
  );
});
