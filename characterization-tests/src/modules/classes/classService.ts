import type Database from "../../database";
import type { CreateClassDTO } from "./classDTO";

export class ClassService {
  constructor(private db: Database) {}

  async createClass(dto: CreateClassDTO) {
    const { name } = dto;

    const cls = await this.db.classes.save(name);

    return cls;
  }
}
