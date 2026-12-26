import type Database from "../../database";
import { CreateStudentDTO } from "./studentDTOS";

export class StudentService {
  constructor(private db: Database) {}

  async findStudents() {
    const data = await this.db.students.getAll();

    return data;
  }

  async createStudent(dto: CreateStudentDTO) {
    const { name } = dto;

    const data = await this.db.students.save(name);

    return data;
  }
}
