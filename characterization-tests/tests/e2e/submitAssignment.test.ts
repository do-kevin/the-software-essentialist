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
import {
  aClassroom,
  anAssignment,
  anEnrolledStudent,
  aStudent,
} from "../fixtures/builders";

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
      let enrolledStudent: EnrolledStudentBuilder;
      let assignment: AssignmentBuilder;
      let studentAssignment: StudentAssignment;

      let requestBody: Partial<Pick<StudentAssignment, "id" & "status">> = {};

      Given(`I have been assigned to an assignment`, async () => {
        classBuilder = aClassroom().withName("Math");

        enrolledStudent = await new EnrolledStudentBuilder()
          .from(classBuilder)
          .and(aStudent().withName(faker.person.fullName()));

        assignment = anAssignment().from(classBuilder).withTitle("Algebra");

        studentAssignment = await new StudentAssignmentBuilder()
          .from(enrolledStudent)
          .and(assignment)
          .build();
      });

      When(`I send a request to submit it`, async () => {
        requestBody = {
          id: studentAssignment.id,
          status: "submitted",
        };

        response = await request(app)
          .patch(`/assignments/submit`)
          .send(requestBody);

        console.log("res: ", response.body);
      });

      Then(`I will see my assignment's status change.`, () => {
        expect(response.body.data.studentId).toBe(studentAssignment.studentId);
        expect(response.body.data.assignmentId).toBe(
          studentAssignment.assignmentId
        );
        expect(response.body.data.status).toBe("submitted");
      });
    }
  );
});
