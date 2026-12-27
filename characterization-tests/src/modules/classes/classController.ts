import {
  Router,
  type Request,
  type Response,
  type NextFunction,
} from "express";
import { ClassService } from "./classService";
import {
  CreateClassDTO,
  FindClassAssignmentsDTO,
  FindClassByIdDTO,
} from "./classDTOS";
import { parseForResponse } from "../../shared/utils";
import type { ErrorHandler } from "../../shared/errorExceptionHandler";
import { ErrorExceptionType } from "../../shared/constants";
import { AssignmentService } from "../assignments/assignmentService";

const Errors = {
  ClassAlreadyExists: "ClassAlreadyExists",
};

export class ClassController {
  private router: Router;

  constructor(
    private classService: ClassService,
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
    this.router.get("/classes", this.getClasses);
    this.router.get("/classes/:id", this.getClass);
    this.router.get("/classes/:id/assignments", this.getClassAssignments);
    this.router.post("/classes", this.createClass);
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

  private getClassAssignments = async (req: Request, res: Response) => {
    try {
      const dto = FindClassAssignmentsDTO.fromRequest(req.params);

      const cls = await this.classService.findClass({ id: dto.classId });

      if (!cls) {
        return res.status(404).json({
          error: ErrorExceptionType.ClassNotFound,
          data: undefined,
          success: false,
        });
      }

      const assignments = await this.assignmentService.getAssignments(dto);

      res.status(200).json({
        error: undefined,
        data: parseForResponse(assignments),
        success: true,
      });
    } catch (error) {
      res.status(500).json({
        error: ErrorExceptionType.ServerError,
        data: undefined,
        success: false,
      });
    }
  };
}
