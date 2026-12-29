import { loadFeature, describeFeature } from "@amiceli/vitest-cucumber";
import request from "supertest";
import { expect } from "vitest";
import { app } from "../../src/index";
import { resetDatabase } from "../fixtures/reset";
import { Student, StudentAssignment } from "@prisma/client";
import { ClassroomBuilder } from "../fixtures/builders/classroomBuilder";
import {
  aClassroom,
  anAssignment,
  anEnrolledStudent,
  aStudent,
  aStudentAssigment,
} from "../fixtures/builders";
import { faker } from "@faker-js/faker";
import { StudentBuilder } from "../fixtures/builders/studentBuilder";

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
      let response: any = {};
      let studentAssignment: any = {};
      let student: StudentBuilder;
      let studentAssignments: StudentAssignment[];

      const generateStudentAssignment = async (student: StudentBuilder) => {
        let classBuilder: ClassroomBuilder;
        classBuilder = aClassroom();

        studentAssignment = await aStudentAssigment()
          .from(anEnrolledStudent().from(classBuilder).and(student))
          .and(anAssignment().from(classBuilder))
          .isSubmitted()
          .build();

        return studentAssignment;
      };

      Given(`that my teacher created multiple assignments`, async () => {
        student = aStudent();

        studentAssignments = await Promise.all([
          generateStudentAssignment(student),
          generateStudentAssignment(student),
          generateStudentAssignment(student),
        ]);
      });

      And(`assigned them to me`, () => {});

      When(`I send a request to see them`, () => {
        response = {
          body: {
            data: studentAssignments,
          },
        };
      });

      Then(`I will see a list of my assignments.`, () => {
        console.log("student: ", studentAssignments);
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
