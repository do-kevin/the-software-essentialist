import type Database from "../../database";
import type { CreateClassDTO, FindClassByNameDTO } from "./classDTOS";

export class ClassService {
  constructor(private db: Database) {}

  async findClasses() {
    const classes = await this.db.classes.get();

    return classes;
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
