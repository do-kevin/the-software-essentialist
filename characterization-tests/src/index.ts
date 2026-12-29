import express, { Request, Response } from "express";
import Database, { prisma } from "./database";
import { ClassService } from "./modules/classes/classService";
import { ClassController } from "./modules/classes/classController";
import { ErrorExceptionHandler } from "./shared/errorExceptionHandler";
import { isUUID, parseForResponse } from "./shared/utils";
import { StudentService } from "./modules/students/studentService";
import { StudentController } from "./modules/students/studentController";
import { AssignmentService } from "./modules/assignments/assignmentService";
import { AssignmentController } from "./modules/assignments/assignmentController";
import { ErrorExceptionType } from "../src/shared/constants";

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

// GET all student submitted assignments
// app.get("/student/:id/assignments", async (req: Request, res: Response) => {
//   try {
//     const { id } = req.params;
//     if (!isUUID(id)) {
//       return res.status(400).json({
//         error: ErrorExceptionType.ValidationError,
//         data: undefined,
//         success: false,
//       });
//     }

//     // check if student exists
//     const student = await prisma.student.findUnique({
//       where: {
//         id,
//       },
//     });

//     if (!student) {
//       return res.status(404).json({
//         error: ErrorExceptionType.StudentNotFound,
//         data: undefined,
//         success: false,
//       });
//     }

//     const studentAssignments = await prisma.studentAssignment.findMany({
//       where: {
//         studentId: id,
//         status: "submitted",
//       },
//       include: {
//         assignment: true,
//       },
//     });

//     res.status(200).json({
//       error: undefined,
//       data: parseForResponse(studentAssignments),
//       success: true,
//     });
//   } catch (error) {
//     res.status(500).json({
//       error: ErrorExceptionType.ServerError,
//       data: undefined,
//       success: false,
//     });
//   }
// });

// GET all student grades
app.get("/student/:id/grades", async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    if (!isUUID(id)) {
      return res.status(400).json({
        error: ErrorExceptionType.ValidationError,
        data: undefined,
        success: false,
      });
    }

    // check if student exists
    const student = await prisma.student.findUnique({
      where: {
        id,
      },
    });

    if (!student) {
      return res.status(404).json({
        error: ErrorExceptionType.StudentNotFound,
        data: undefined,
        success: false,
      });
    }

    const studentAssignments = await prisma.studentAssignment.findMany({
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

    res.status(200).json({
      error: undefined,
      data: parseForResponse(studentAssignments),
      success: true,
    });
  } catch (error) {
    res.status(500).json({
      error: ErrorExceptionType.ServerError,
      data: undefined,
      success: false,
    });
  }
});

// setupRouters conversion
app.use("/classes", classController.getRouter());

app.get("/students", studentController.getRouter());
app.get("/students/:id", studentController.getRouter());
app.get("/students/:id/assignments", studentController.getRouter());
app.post("/students", studentController.getRouter());

app.use("/assignments", assignmentController.getRouter());

export { app };
