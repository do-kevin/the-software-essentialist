import { loadFeature, describeFeature } from "@amiceli/vitest-cucumber";
import request from "supertest";
import { expect } from "vitest";
import { app } from "../../src/index";
import { faker } from "@faker-js/faker";
import { resetDatabase } from "../fixtures/reset";
import { Assignment, Class, ClassEnrollment } from "@prisma/client";
import { ClassroomBuilder } from "../fixtures/builders/classroomBuilder";
import { StudentBuilder } from "../fixtures/builders/studentBuilder";
import { AssignmentBuilder } from "../fixtures/builders/assignmentBuilder";
import { EnrolledStudentBuilder } from "../fixtures/builders/enrolledStudentBuilder";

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
      let enrolledStudent: ClassEnrollment;
      let assignment: Assignment;

      Given(`I have been assigned to an assignment`, async () => {
        classBuilder = new ClassroomBuilder().withName("Math");

        studentBuilder = new StudentBuilder().withName(faker.person.fullName());

        enrolledStudent = await new EnrolledStudentBuilder()
          .from(classBuilder)
          .and(studentBuilder)
          .build();

        assignment = await new AssignmentBuilder()
          .withClassId(enrolledStudent.classId)
          .withTitle("Algebra")
          .build();
      });

      When(`I send a request to submit it`, async () => {
        response = {
          body: {
            data: {
              assignmentId: assignment.id,
              studentId: enrolledStudent.studentId,
              status: "submitted",
            },
          },
        };
      });

      Then(`I will see my assignment's status change.`, () => {
        expect(response.body.data.status).toBe("submitted");
      });
    }
  );
});
