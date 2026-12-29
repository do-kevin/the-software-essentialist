import { Student } from "@prisma/client";
import { prisma } from "../../../src/database";
import { faker } from "@faker-js/faker";

export class StudentBuilder {
  private student: Partial<Student>;
  private created?: Promise<Student>;

  constructor() {
    this.student = {
      name: faker.person.fullName(),
    };
  }

  withRandomDetails = () => {
    this.student.name = faker.person.fullName();
    return this;
  };

  withName = (name: string) => {
    this.student.name = name;
    return this;
  };

  build = () => {
    if (!this.created) {
      this.created = prisma.student.create({
        data: {
          name: this.student.name as string,
        },
      });
    }

    return this.created;
  };
}
