import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

interface ClassPersistance {
  save(name: string): any;
  getByName(name: string): any;
}

interface StudentPersistance {
  save(name: string): any;
}

export class Database {
  public classes: ClassPersistance;
  public students: StudentPersistance;

  constructor(private prisma: PrismaClient) {
    this.classes = this.buildClassPersistance();
    this.students = this.buildStudentPersistence();
  }

  private buildClassPersistance = (): ClassPersistance => {
    return {
      save: this.saveClass,
      getByName: this.getFirstClass,
    };
  };

  private saveClass = async (name: string) => {
    const cls = await this.prisma.class.create({
      data: { name },
    });

    return cls;
  };

  private getFirstClass = async (name: string) => {
    const data = await this.prisma.class.findFirst({
      where: {
        name,
      },
    });

    return data;
  };

  private buildStudentPersistence = (): StudentPersistance => {
    return {
      save: this.saveStudent,
    };
  };

  private saveStudent = async (name: string) => {
    const student = await this.prisma.student.create({
      data: { name },
    });

    return student;
  };
}

export { prisma };

export default Database;
