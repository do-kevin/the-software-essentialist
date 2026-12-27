import type Database from "../../database";
import type {
  CreateClassDTO,
  FindClassByIdDTO,
  FindClassByNameDTO,
} from "./classDTOS";

export class ClassService {
  constructor(private db: Database) {}

  async findClasses() {
    const classes = await this.db.classes.getAll();

    return classes;
  }

  async findClass(dto: FindClassByIdDTO) {
    const { id } = dto;

    console.log("classId: ", id);

    const cls = await this.db.classes.get(id);
    return cls;
  }

  async createClass(dto: CreateClassDTO) {
    const { name } = dto;

    const cls = await this.db.classes.save(name);

    return cls;
  }

  async findFirstCLass(dto: FindClassByNameDTO) {
    const { name } = dto;

    const cls = await this.db.classes.getByName(name);

    return cls;
  }
}
