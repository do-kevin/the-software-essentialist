import type Database from "../../database";
import type {
  CreateClassDTO,
  CreateClassEnrollmentDTO,
  FindClassByIdDTO,
  FindClassByNameDTO,
  FindClassEnrollmentDTO,
} from "./classDTOS";

export class ClassService {
  constructor(private db: Database) {}

  async findClasses() {
    const classes = await this.db.classes.getAll();

    return classes;
  }

  async findClass(dto: FindClassByIdDTO) {
    const { id } = dto;

    const cls = await this.db.classes.get(id);
    return cls;
  }

  async createClass(dto: CreateClassDTO) {
    const { name } = dto;

    const cls = await this.db.classes.save(name);

    return cls;
  }

  async findClassEnrollment(dto: FindClassEnrollmentDTO) {
    const { classId, studentId } = dto;

    const enrollment = await this.db.classes.getEnrollment(classId, studentId);

    return enrollment;
  }

  async createClassEnrollment(dto: CreateClassEnrollmentDTO) {
    const { classId, studentId } = dto;

    const enrollment = await this.db.classes.saveEnrollment(classId, studentId);

    return enrollment;
  }

  async findFirstCLass(dto: FindClassByNameDTO) {
    const { name } = dto;

    const cls = await this.db.classes.getByName(name);

    return cls;
  }
}
