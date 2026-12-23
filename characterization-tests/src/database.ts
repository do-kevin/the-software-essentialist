import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

interface ClassPersistance {
  save(name: string): any;
  getByName(name: string): any;
}

export class Database {
  public classes: ClassPersistance;

  constructor(private prisma: PrismaClient) {
    this.classes = this.buildClassPersistance();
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
}

export { prisma };

export default Database;
