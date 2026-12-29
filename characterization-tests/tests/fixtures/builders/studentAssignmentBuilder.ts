import { StudentAssignment } from "@prisma/client";
import { prisma } from "../../../src/database";
import { EnrolledStudentBuilder } from "./enrolledStudentBuilder";
import { AssignmentBuilder } from "./assignmentBuilder";

export class StudentAssignmentBuilder {
  private assignmentBuilder?: AssignmentBuilder;
  private enrolledStudentBuilder?: EnrolledStudentBuilder;
  private studentAssignment: Partial<StudentAssignment>;

  constructor() {
    this.studentAssignment = {};
  }

  from = (enrolledStudentBuilder: EnrolledStudentBuilder) => {
    this.enrolledStudentBuilder = enrolledStudentBuilder;
    return this;
  };

  and = (assignmentBuilder: AssignmentBuilder) => {
    this.assignmentBuilder = assignmentBuilder;
    return this;
  };

  isSubmitted = () => {
    this.studentAssignment.status = "submitted";
    return this;
  };

  withGrade(grade: string) {
    this.studentAssignment.grade = grade;
    return this;
  }

  build = async () => {
    if (!this.enrolledStudentBuilder) {
      throw new Error("You must define the enrolledStudentBuilder");
    }
    if (!this.assignmentBuilder) {
      throw new Error("You must define the assignmentBuilder");
    }

    const student = await this.enrolledStudentBuilder.build();

    const assignment = await this.assignmentBuilder.build();

    return prisma.studentAssignment.create({
      data: {
        studentId: student.studentId,
        assignmentId: assignment.id,
        status: this.studentAssignment.status,
        grade: this.studentAssignment.grade,
      },
    });
  };
}
