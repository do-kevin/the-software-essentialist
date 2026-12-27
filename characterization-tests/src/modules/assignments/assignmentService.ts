import type Database from "../../database";
import type { CreateAssignmentDTO, GetAssignmentsDTO } from "./assignmentDTOS";

export class AssignmentService {
  constructor(private db: Database) {}

  async getAssignments(dto: GetAssignmentsDTO) {
    const { classId } = dto;
    const data = await this.db.assignments.getAll(classId);
    return data;
  }

  async createAssignment(dto: CreateAssignmentDTO) {
    const { classId, title } = dto;
    const data = await this.db.assignments.save(classId, title);

    return data;
  }
}
