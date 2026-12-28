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
import { faker } from "@faker-js/faker";
const feature = await loadFeature("tests/features/grade-assignment.feature");

describeFeature(feature, ({ BeforeEachScenario, Scenario }) => {
  BeforeEachScenario(async () => {
    await resetDatabase();
  });

  Scenario(`Successfully grade student assignment`, ({ Given, When, Then }) => {
    let response: any = {};
    let studentAssignment: StudentAssignment;
    let classBuilder: ClassroomBuilder;
    let requestBody: Partial<Pick<StudentAssignment, "id" | "grade">> = {};

    Given(`there is a submitted student assignment`, async () => {
      classBuilder = aClassroom();

      studentAssignment = await aStudentAssigment()
        .from(anEnrolledStudent().from(classBuilder).and(aStudent()))
        .and(anAssignment().from(classBuilder))
        .isSubmitted()
        .build();
    });

    When(`I send a request to set a grade on it`, async () => {
      requestBody = {
        id: studentAssignment.id,
        grade: "B",
      };

      response = await request(app)
        .patch("/assignments/grade")
        .send(requestBody);
    });

    Then(`the student will see the grade from their assignment.`, () => {
      expect(response.body.data.id).toBe(studentAssignment.id);
      expect(response.body.data.status).toBe("submitted");
      expect(response.body.data.grade).toBe("B");
    });
  });
});
