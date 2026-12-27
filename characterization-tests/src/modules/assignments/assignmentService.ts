import type Database from "../../database";
import type { CreateAssignmentDTO } from "./assignmentDTOS";

export class AssignmentService {
  constructor(private db: Database) {}

  async getAssignments() {
    const data = await this.db.assignments.getAll();
    return data;
  }

  async createAssignment(dto: CreateAssignmentDTO) {
    const { classId, title } = dto;
    const data = await this.db.assignments.save(classId, title);

    return data;
  }
}
