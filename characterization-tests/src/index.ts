import express from "express";
import Database, { prisma } from "./database";
import { ClassService } from "./modules/classes/classService";
import { ClassController } from "./modules/classes/classController";
import { ErrorExceptionHandler } from "./shared/errorExceptionHandler";
import { StudentService } from "./modules/students/studentService";
import { StudentController } from "./modules/students/studentController";
import { AssignmentService } from "./modules/assignments/assignmentService";
import { AssignmentController } from "./modules/assignments/assignmentController";

const cors = require("cors");
const app = express();
app.use(express.json());
app.use(cors());

const database = new Database(prisma);

// composition root - bootstrap.ts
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

// API Endpoints

// setupRouters conversion
app.use("/classes", classController.getRouter());
app.use("/students", studentController.getRouter());
app.use("/assignments", assignmentController.getRouter());

export { app };
