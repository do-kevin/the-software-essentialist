import { AssignmentBuilder } from "./assignmentBuilder";
import { ClassroomBuilder } from "./classroomBuilder";
import { EnrolledStudentBuilder } from "./enrolledStudentBuilder";
import { StudentAssignmentBuilder } from "./studentAssignmentBuilder";
import { StudentBuilder } from "./studentBuilder";

export const aClassroom = () => new ClassroomBuilder();

export const aStudent = () => new StudentBuilder();

export const anAssignment = () => new AssignmentBuilder();

export const anEnrolledStudent = () => new EnrolledStudentBuilder();

export const aStudentAssignment = () => new StudentAssignmentBuilder();

export const aStudentAssigment = () => new StudentAssignmentBuilder();
