import {
  Router,
  type Request,
  type Response,
  type NextFunction,
} from "express";
import { parseForResponse } from "../../shared/utils";
import type { ErrorHandler } from "../../shared/errorExceptionHandler";
import { StudentService } from "./studentService";
import { CreateStudentDTO } from "./studentDTOS";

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
    this.router.post("/students", this.createStudent);
  }

  private setupErrorHandler() {
    this.router.use(this.errorHandler);
  }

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
}
