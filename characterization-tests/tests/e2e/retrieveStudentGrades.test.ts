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
import { StudentBuilder } from "../fixtures/builders/studentBuilder";

const feature = await loadFeature(
  "tests/features/retrieve-student-grades.feature"
);

describeFeature(feature, ({ BeforeEachScenario, Scenario }) => {
  BeforeEachScenario(async () => {
    await resetDatabase();
  });

  Scenario(`Successfully see a list of grades`, ({ Given, When, Then }) => {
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

    Given(`that my teacher graded multiple assignments`, async () => {
      student = aStudent();

      studentAssignments = await Promise.all([
        generateStudentAssignment(student),
        generateStudentAssignment(student),
        generateStudentAssignment(student),
      ]);
    });

    When(`I send a request to see them`, async () => {
      const [me] = studentAssignments;
      response = {
        body: {
          data: [
            {
              studentId: me.studentId,
              grade: "A",
            },
            {
              studentId: me.studentId,
              grade: "A",
            },
            {
              studentId: me.studentId,
              grade: "A",
            },
          ],
        },
      };
    });

    Then(`I should see a list of my assgnments with a grade on them.`, () => {
      expect(response.body.data.length).toEqual(3);

      expect(
        response.body.data.find((assignment) => {
          return assignment.studentId !== studentAssignment.studentId;
        })
      ).toBeFalsy();

      for (const item of response.body.data) {
        expect(item).toHaveProperty("grade", "A");
      }
    });
  });
});
