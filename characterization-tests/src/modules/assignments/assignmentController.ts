import {
  Router,
  type Request,
  type Response,
  type NextFunction,
} from "express";
import { parseForResponse } from "../../shared/utils";
import type { ErrorHandler } from "../../shared/errorExceptionHandler";
import { AssignmentService } from "./assignmentService";
import {
  CreateAssignmentDTO,
  GetAssignmentDTO,
  GetAssignmentsDTO,
} from "./assignmentDTOS";
import { ErrorExceptionType } from "../../shared/constants";

export class AssignmentController {
  private router: Router;

  constructor(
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
    this.router.get("/assignments", this.getAssignments);
    this.router.get("/assignments/:id", this.getAssignment);
    this.router.post("/assignments", this.createAssignment);
  }

  private setupErrorHandler() {
    this.router.use(this.errorHandler);
  }

  private getAssignments = async (
    req: Request,
    res: Response,
    next: NextFunction
  ) => {
    try {
      const dto = GetAssignmentsDTO.fromRequest(req.body);

      const data = await this.assignmentService.getAssignments(dto);

      res.status(200).json({
        error: undefined,
        data: parseForResponse(data),
        success: true,
      });
    } catch (error) {
      next(error);
    }
  };

  private getAssignment = async (
    req: Request,
    res: Response,
    next: NextFunction
  ) => {
    try {
      const dto = GetAssignmentDTO.fromRequest(req.params);

      const data = await this.assignmentService.getAssignment(dto);

      if (!data) {
        return res.status(404).json({
          error: ErrorExceptionType.AssignmentNotFound,
          data: undefined,
          success: false,
        });
      }

      res.status(200).json({
        error: undefined,
        data: parseForResponse(data),
        success: true,
      });
    } catch (error) {
      next(error);
    }
  };

  private createAssignment = async (
    req: Request,
    res: Response,
    next: NextFunction
  ) => {
    try {
      const dto = CreateAssignmentDTO.fromRequest(req.body);

      const data = await this.assignmentService.createAssignment(dto);

      res.status(201).json({
        error: undefined,
        data: parseForResponse(data),
        success: true,
      });
    } catch (error) {
      next(error);
    }
  };
}
