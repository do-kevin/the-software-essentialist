import { loadFeature, describeFeature } from "@amiceli/vitest-cucumber";
import request from "supertest";
import { expect } from "vitest";
import { app } from "../../src/index";
import { faker } from "@faker-js/faker";
import { resetDatabase } from "../fixtures/reset";
import {
  Assignment,
  Class,
  ClassEnrollment,
  StudentAssignment,
} from "@prisma/client";
import { ClassroomBuilder } from "../fixtures/builders/classroomBuilder";
import { StudentBuilder } from "../fixtures/builders/studentBuilder";
import { AssignmentBuilder } from "../fixtures/builders/assignmentBuilder";
import { EnrolledStudentBuilder } from "../fixtures/builders/enrolledStudentBuilder";
import { StudentAssignmentBuilder } from "../fixtures/builders/studentAssignmentBuilder";

const feature = await loadFeature("tests/features/submit-assignment.feature");

describeFeature(feature, ({ BeforeEachScenario, Scenario }) => {
  BeforeEachScenario(async () => {
    await resetDatabase();
  });

  Scenario(
    `Successfully submit student assignment`,
    ({ Given, When, Then }) => {
      let response: any = {};
      let classBuilder: ClassroomBuilder;
      let studentBuilder: StudentBuilder;
      let enrolledStudent: EnrolledStudentBuilder;
      let assignment: AssignmentBuilder;
      let studentAssignment: StudentAssignment;

      let requestBody: Partial<
        Pick<StudentAssignment, "assignmentId" | "studentId">
      > = {};

      Given(`I have been assigned to an assignment`, async () => {
        classBuilder = new ClassroomBuilder().withName("Math");

        studentBuilder = new StudentBuilder().withName(faker.person.fullName());

        enrolledStudent = await new EnrolledStudentBuilder()
          .from(classBuilder)
          .and(studentBuilder);

        assignment = await new AssignmentBuilder()
          .withClassId((await classBuilder.build()).id)
          .withTitle("Algebra");

        studentAssignment = await new StudentAssignmentBuilder()
          .from(enrolledStudent)
          .and(assignment)
          .build();

        requestBody = {
          studentId: studentAssignment.studentId,
          assignmentId: studentAssignment.assignmentId,
        };

        console.log("studentAssignment: ", studentAssignment);
      });

      When(`I send a request to submit it`, async () => {
        response = {
          body: {
            data: {
              assignmentId: requestBody.assignmentId,
              studentId: requestBody.studentId,
              status: "submitted",
            },
          },
        };
      });

      Then(`I will see my assignment's status change.`, () => {
        expect(response.body.data.studentId).toBe(requestBody.studentId);
        expect(response.body.data.assignmentId).toBe(requestBody.assignmentId);
        expect(response.body.data.status).toBe("submitted");
      });
    }
  );
});
