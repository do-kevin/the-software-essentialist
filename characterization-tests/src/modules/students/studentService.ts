import type Database from "../../database";
import {
  CreateStudentDTO,
  FindStudentByIdDTO,
  GetStudentAssignmentsDTO,
  GetStudentGradesDTO,
} from "./studentDTOS";

export class StudentService {
  constructor(private db: Database) {}

  async findStudents() {
    const data = await this.db.students.getAll();

    return data;
  }

  async findStudent(dto: FindStudentByIdDTO) {
    const { id } = dto;
    const data = await this.db.students.get(id);
    return data;
  }

  async createStudent(dto: CreateStudentDTO) {
    const { name } = dto;

    const data = await this.db.students.save(name);

    return data;
  }

  async getStudentAssignments(dto: GetStudentAssignmentsDTO) {
    const { id } = dto;

    const data = await this.db.students.getAssignments(id);

    return data;
  }

  async getStudentGrades(dto: GetStudentGradesDTO) {
    const { id } = dto;

    const data = await this.db.students.getGrades(id);

    return data;
  }
}
