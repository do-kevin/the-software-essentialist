import {
  Router,
  type Request,
  type Response,
  type NextFunction,
} from "express";
import { ClassService } from "./classService";
import {
  CreateClassDTO,
  CreateClassEnrollmentDTO,
  FindClassAssignmentsDTO,
  FindClassByIdDTO,
} from "./classDTOS";
import { parseForResponse } from "../../shared/utils";
import type { ErrorHandler } from "../../shared/errorExceptionHandler";
import { AssignmentService } from "../assignments/assignmentService";
import { StudentService } from "../students/studentService";
import {
  ClassNotFoundException,
  StudentAlreadyEnrolledException,
  StudentNotFoundException,
} from "../../shared/exceptions";

const Errors = {
  ClassAlreadyExists: "ClassAlreadyExists",
};

export class ClassController {
  private router: Router;

  constructor(
    private classService: ClassService,
    private studentService: StudentService,
    private assignmentService: AssignmentService,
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
    this.router.get("/", this.getClasses);
    this.router.get("/:id", this.getClass);
    this.router.get("/:id/assignments", this.getClassAssignments);
    this.router.post("/", this.createClass);
    this.router.post("/enrollments", this.createClassEnrollment);
  }

  private setupErrorHandler() {
    this.router.use(this.errorHandler);
  }

  private getClasses = async (
    req: Request,
    res: Response,
    next: NextFunction
  ) => {
    try {
      const data = await this.classService.findClasses();

      res.status(200).json({
        error: undefined,
        data: parseForResponse(data),
        success: true,
      });
    } catch (error) {
      next(error);
    }
  };

  private getClass = async (
    req: Request,
    res: Response,
    next: NextFunction
  ) => {
    try {
      const dto = FindClassByIdDTO.fromRequest(req.params);

      const data = await this.classService.findClass(dto);

      res.status(200).json({
        error: undefined,
        data: parseForResponse(data),
        success: true,
      });
    } catch (error) {
      next(error);
    }
  };

  private createClass = async (
    req: Request,
    res: Response,
    next: NextFunction
  ) => {
    try {
      const dto = CreateClassDTO.fromRequest(req.body);

      const duplicatedClassRoom = await this.classService.findFirstCLass(dto);

      if (duplicatedClassRoom) {
        return res.status(409).json({
          error: Errors.ClassAlreadyExists,
          data: duplicatedClassRoom,
          success: false,
        });
      }

      const data = await this.classService.createClass(dto);

      res.status(201).json({
        error: undefined,
        data: parseForResponse(data),
        success: true,
      });
    } catch (error) {
      next(error);
    }
  };

  private createClassEnrollment = async (
    req: Request,
    res: Response,
    next: NextFunction
  ) => {
    try {
      const dto = CreateClassEnrollmentDTO.fromRequest(req.body);

      const { studentId, classId } = dto;

      const student = await this.studentService.findStudent({ id: studentId });

      if (!student) {
        throw new StudentNotFoundException();
      }

      const cls = await this.classService.findClass({ id: classId });

      const duplicatedClassEnrollment =
        await this.classService.findClassEnrollment(dto);

      if (duplicatedClassEnrollment) {
        throw new StudentAlreadyEnrolledException();
      }

      if (!cls) {
        throw new ClassNotFoundException(classId);
      }

      const classEnrollment = await this.classService.createClassEnrollment(
        dto
      );

      res.status(201).json({
        error: undefined,
        data: parseForResponse(classEnrollment),
        success: true,
      });
    } catch (error) {
      next(error);
    }
  };

  private getClassAssignments = async (
    req: Request,
    res: Response,
    next: NextFunction
  ) => {
    try {
      const dto = FindClassAssignmentsDTO.fromRequest(req.params);

      const cls = await this.classService.findClass({ id: dto.classId });

      if (!cls) {
        throw new ClassNotFoundException(dto.classId);
      }

      const assignments = await this.assignmentService.getAssignments(dto);

      res.status(200).json({
        error: undefined,
        data: parseForResponse(assignments),
        success: true,
      });
    } catch (error) {
      next(error);
    }
  };
}
