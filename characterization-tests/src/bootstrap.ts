import Database from "./database";
import { ClassService } from "./modules/classes/classService";
import { ClassController } from "./modules/classes/classController";
import { ErrorExceptionHandler } from "./shared/errorExceptionHandler";
import { StudentService } from "./modules/students/studentService";
import { StudentController } from "./modules/students/studentController";
import { AssignmentService } from "./modules/assignments/assignmentService";
import { AssignmentController } from "./modules/assignments/assignmentController";
import { Server } from "./server";
import { prisma } from "./prisma";

const database = new Database(prisma);

const errorExceptionHandler = new ErrorExceptionHandler();

const classService = new ClassService(database);

const studentService = new StudentService(database);
const studentController = new StudentController(
  studentService,
  errorExceptionHandler.handle
);

const assignmentService = new AssignmentService(database);
const assignmentController = new AssignmentController(
  assignmentService,
  studentService,
  errorExceptionHandler.handle
);

const classController = new ClassController(
  classService,
  studentService,
  assignmentService,
  errorExceptionHandler.handle
);

const server = new Server(
  classController,
  studentController,
  assignmentController
);

export { server };
