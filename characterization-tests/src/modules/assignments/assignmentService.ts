import type Database from "../../database";
import type {
  CreateAssignmentDTO,
  GetAssignmentDTO,
  GetAssignmentsDTO,
  GetStudentAssignmentDTO,
  GradeAssignmentDTO,
  SetAssignmentStatusDTO,
  SetStudentAssignmentDTO,
} from "./assignmentDTOS";

export class AssignmentService {
  constructor(private db: Database) {}

  async getAssignments(dto: GetAssignmentsDTO) {
    const { classId } = dto;
    const data = await this.db.assignments.getAll(classId);
    return data;
  }

  async getAssignment(dto: GetAssignmentDTO) {
    const { id } = dto;
    const data = await this.db.assignments.get(id);
    return data;
  }

  async createAssignment(dto: CreateAssignmentDTO) {
    const { classId, title } = dto;
    const data = await this.db.assignments.save(classId, title);

    return data;
  }

  async getStudentAssignment(dto: GetStudentAssignmentDTO) {
    const { id } = dto;

    const data = await this.db.assignments.getStudentAssignment(id);

    return data;
  }

  async setStudentAssignment(dto: SetStudentAssignmentDTO) {
    const { assignmentId, studentId } = dto;

    const data = await this.db.assignments.set(assignmentId, studentId);

    return data;
  }

  async setStudentAssignmentStatus(dto: SetAssignmentStatusDTO) {
    const { id, status } = dto;

    const data = await this.db.assignments.updateAssignmentStatus(id, status);

    return data;
  }

  async gradeStudentAssignment(dto: GradeAssignmentDTO) {
    const { id, grade } = dto;

    const data = await this.db.assignments.grade(id, grade);

    return data;
  }
}
