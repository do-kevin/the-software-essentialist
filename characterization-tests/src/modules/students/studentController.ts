import {
  Router,
  type Request,
  type Response,
  type NextFunction,
} from "express";
import { parseForResponse } from "../../shared/utils";
import type { ErrorHandler } from "../../shared/errorExceptionHandler";
import { StudentService } from "./studentService";
import {
  CreateStudentDTO,
  FindStudentByIdDTO,
  GetStudentAssignmentsDTO,
} from "./studentDTOS";
import { ErrorExceptionType } from "../../shared/constants";

export class StudentController {
  private router: Router;

  constructor(
    private studentService: StudentService,
    private errorHandler: ErrorHandler
  ) {
    this.router = Router();
    this.setupRoutes();
    this.setupErrorHandler();
  }

  getRouter() {
    return this.router;
  }

  private setupRoutes() {
    this.router.get("/students", this.getStudents);
    this.router.get("/students/:id", this.getStudent);
    this.router.get("/students/:id/assignments", this.getAssignments);
    this.router.post("/students", this.createStudent);
  }

  private setupErrorHandler() {
    this.router.use(this.errorHandler);
  }

  private getStudents = async (
    req: Request,
    res: Response,
    next: NextFunction
  ) => {
    try {
      const students = await this.studentService.findStudents();

      res.status(200).json({
        error: undefined,
        data: parseForResponse(students),
        success: true,
      });
    } catch (error) {
      next(error);
    }
  };

  private getStudent = async (
    req: Request,
    res: Response,
    next: NextFunction
  ) => {
    try {
      const dto = FindStudentByIdDTO.fromRequest(req.params);

      const student = await this.studentService.findStudent(dto);

      if (!student) {
        return res.status(404).json({
          error: ErrorExceptionType.StudentNotFound,
          data: undefined,
          success: false,
        });
      }

      res.status(200).json({
        error: undefined,
        data: parseForResponse(student),
        success: true,
      });
    } catch (error) {
      next(error);
    }
  };

  private createStudent = async (
    req: Request,
    res: Response,
    next: NextFunction
  ) => {
    try {
      const dto = CreateStudentDTO.fromRequest(req.body);

      const student = await this.studentService.createStudent(dto);

      res.status(201).json({
        error: undefined,
        data: parseForResponse(student),
        success: true,
      });
    } catch (error) {
      next(error);
    }
  };

  private getAssignments = async (
    req: Request,
    res: Response,
    next: NextFunction
  ) => {
    try {
      const dto = GetStudentAssignmentsDTO.fromRequest(req.params);

      const student = await this.studentService.findStudent(dto);

      if (!student) {
        return res.status(404).json({
          error: ErrorExceptionType.StudentNotFound,
          data: undefined,
          success: false,
        });
      }

      const studentAssignments =
        await this.studentService.getStudentAssignments(dto);

      res.status(200).json({
        error: undefined,
        data: parseForResponse(studentAssignments),
        success: true,
      });
    } catch (error) {
      next(error);
    }
  };
}
