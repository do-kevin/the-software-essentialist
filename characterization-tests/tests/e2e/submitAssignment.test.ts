import { loadFeature, describeFeature } from "@amiceli/vitest-cucumber";
import request from "supertest";
import { expect } from "vitest";
import { server } from "../../src/bootstrap";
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
      let studentAssignment: StudentAssignment;

      let requestBody: Partial<Pick<StudentAssignment, "id" & "status">> = {};

      Given(`I have been assigned to an assignment`, async () => {
        classBuilder = aClassroom();

        studentAssignment = await aStudentAssigment()
          .from(anEnrolledStudent().from(classBuilder).and(aStudent()))
          .and(anAssignment().from(classBuilder))
          .build();
      });

      When(`I send a request to submit it`, async () => {
        requestBody = {
          id: studentAssignment.id,
          status: "submitted",
        };

        response = await request(server.app)
          .patch(`/assignments/submit`)
          .send(requestBody);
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
