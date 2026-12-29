import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

interface ClassPersistance {
  save(name: string): any;
  saveEnrollment(classId: string, studentId: string): any;
  getByName(name: string): any;
  getAll(): any;
  get(id: string): any;
  getEnrollment(classId: string, studentId: string): any;
}

interface StudentPersistance {
  save(name: string): any;
  getAll(): any;
  get(id: string): any;
  getAssignments(id: string): any;
  getGrades(id: string): any;
}

interface AssignmentPersistance {
  save(classId: string, title: string): any;
  getAll(classId: string): any;
  get(id: string): any;
  set(assignmentId: string, studentId: string): any;
  getStudentAssignment(id: string): any;
  updateAssignmentStatus(id: string, status?: string): any;
  grade(id: string, grade: string): any;
}

export class Database {
  public classes: ClassPersistance;
  public students: StudentPersistance;
  public assignments: AssignmentPersistance;

  constructor(private prisma: PrismaClient) {
    this.classes = this.buildClassPersistance();
    this.students = this.buildStudentPersistence();
    this.assignments = this.buildAssignmentPersistance();
  }

  private buildClassPersistance = (): ClassPersistance => {
    return {
      save: this.saveClass,
      saveEnrollment: this.saveEnrollment,
      getByName: this.getFirstClass,
      getAll: this.getClasses,
      get: this.getClass,
      getEnrollment: this.getEnrollment,
    };
  };

  private getClasses = async (id?: string | undefined) => {
    const data = await this.prisma.class.findMany();

    return data;
  };

  private getClass = async (id: string) => {
    let data = await this.prisma.class.findUnique({
      where: {
        id,
      },
    });

    return data;
  };

  private saveClass = async (name: string) => {
    const cls = await this.prisma.class.create({
      data: { name },
    });

    return cls;
  };

  private getEnrollment = async (classId: string, studentId: string) => {
    const data = await this.prisma.classEnrollment.findFirst({
      where: {
        studentId,
        classId,
      },
    });

    return data;
  };

  private saveEnrollment = async (classId: string, studentId: string) => {
    const data = await this.prisma.classEnrollment.create({
      data: {
        studentId,
        classId,
      },
    });

    return data;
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
      getAll: this.getStudents,
      get: this.getStudent,
      getAssignments: this.getStudentAssignments,
      getGrades: this.getStudentGrades,
    };
  };

  private getStudents = async () => {
    const students = await this.prisma.student.findMany({
      include: {
        classes: true,
        assignments: true,
        reportCards: true,
      },
      orderBy: {
        name: "asc",
      },
    });

    return students;
  };

  private getStudent = async (id: string) => {
    const data = await this.prisma.student.findUnique({
      where: {
        id,
      },
      include: {
        classes: true,
        assignments: true,
        reportCards: true,
      },
    });

    return data;
  };

  private saveStudent = async (name: string) => {
    const student = await this.prisma.student.create({
      data: { name },
    });

    return student;
  };

  private getStudentAssignments = async (id: string) => {
    const studentAssignments = await this.prisma.studentAssignment.findMany({
      where: {
        studentId: id,
        status: "submitted",
      },
      include: {
        assignment: true,
      },
    });

    return studentAssignments;
  };

  private buildAssignmentPersistance = (): AssignmentPersistance => {
    return {
      getAll: this.getAssignments,
      get: this.getAssignment,
      save: this.saveAssignment,
      set: this.setAssignment,
      getStudentAssignment: this.getStudentAssignment,
      updateAssignmentStatus: this.updateStudentAssignment,
      grade: this.updateGrade,
    };
  };

  private getAssignments = async (id: string) => {
    const assignments = await this.prisma.assignment.findMany({
      include: {
        class: true,
        studentTasks: true,
      },
      where: {
        classId: id,
      },
    });

    return assignments;
  };

  private getAssignment = async (id: string) => {
    const assignment = await this.prisma.assignment.findUnique({
      include: {
        class: true,
        studentTasks: true,
      },
      where: {
        id,
      },
    });

    return assignment;
  };

  private getStudentAssignment = async (id: string) => {
    const studentAssignment = await this.prisma.studentAssignment.findUnique({
      where: {
        id,
      },
    });

    return studentAssignment;
  };

  private setAssignment = async (assignmentId: string, studentId: string) => {
    const studentAssignment = await this.prisma.studentAssignment.create({
      data: {
        studentId,
        assignmentId,
      },
    });

    return studentAssignment;
  };

  private saveAssignment = async (classId: string, title: string) => {
    const assignment = await this.prisma.assignment.create({
      data: {
        classId,
        title,
      },
    });

    return assignment;
  };

  private updateStudentAssignment = async (id: string, status: string) => {
    const studentAssignment = await this.prisma.studentAssignment.update({
      where: {
        id,
      },
      data: {
        status,
      },
    });

    return studentAssignment;
  };

  private getStudentGrades = async (id: string) => {
    const studentAssignments = await this.prisma.studentAssignment.findMany({
      where: {
        studentId: id,
        status: "submitted",
        grade: {
          not: null,
        },
      },
      include: {
        assignment: true,
      },
    });

    return studentAssignments;
  };

  private updateGrade = async (id: string, grade: string) => {
    const studentAssignment = await this.prisma.studentAssignment.update({
      where: {
        id,
      },
      data: {
        grade,
      },
    });

    return studentAssignment;
  };
}

export { prisma };

export default Database;
