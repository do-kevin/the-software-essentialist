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
  GetStudentAssignmentDTO,
  SetAssignmentStatusDTO,
  SetStudentAssignmentDTO,
} from "./assignmentDTOS";
import { ErrorExceptionType } from "../../shared/constants";
import { StudentService } from "../students/studentService";

export class AssignmentController {
  private router: Router;

  constructor(
    private assignmentService: AssignmentService,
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
    this.router.get("/assignments", this.getAssignments);
    this.router.get("/assignments/:id", this.getAssignment);
    this.router.get("/assignments/student", this.findStudentAssignment);
    this.router.post("/assignments", this.createAssignment);
    this.router.post("/assignments/:id/student", this.setAssignment);
    this.router.patch("/assignments/submit", this.submitAssignment);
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

  private findStudentAssignment = async (
    req: Request,
    res: Response,
    next: NextFunction
  ) => {
    try {
      const dto = GetStudentAssignmentDTO.fromRequest(req.body);

      const data = await this.assignmentService.getStudentAssignment(dto);

      res.status(201).json({
        error: undefined,
        data: parseForResponse(data),
        success: true,
      });
    } catch (error) {
      next(error);
    }
  };

  private setAssignment = async (
    req: Request,
    res: Response,
    next: NextFunction
  ) => {
    try {
      const input = {
        assignmentId: req.params.id,
        studentId: req.body.studentId,
      };

      const dto = await SetStudentAssignmentDTO.fromRequest(input);

      const { studentId, assignmentId } = dto;

      const student = await this.studentService.findStudent({
        id: studentId,
      });

      if (!student) {
        return res.status(404).json({
          error: ErrorExceptionType.StudentNotFound,
          data: undefined,
          success: false,
        });
      }

      const assignment = await this.assignmentService.getAssignment({
        id: assignmentId,
      });

      if (!assignment) {
        return res.status(404).json({
          error: ErrorExceptionType.AssignmentNotFound,
          data: undefined,
          success: false,
        });
      }

      const studentAssignment =
        await this.assignmentService.setStudentAssignment(dto);

      res.status(201).json({
        error: undefined,
        data: parseForResponse(studentAssignment),
        success: true,
      });
    } catch (error) {
      next(error);
    }
  };

  private submitAssignment = async (
    req: Request,
    res: Response,
    next: NextFunction
  ) => {
    try {
      console.log("body: ", req.body);
      const dto = SetAssignmentStatusDTO.fromRequest(req.body);

      let studentAssignment = await this.assignmentService.getStudentAssignment(
        dto
      );

      if (!studentAssignment) {
        return res.status(404).json({
          error: ErrorExceptionType.AssignmentNotFound,
          data: undefined,
          success: false,
        });
      }

      const { id } = dto;

      studentAssignment =
        await this.assignmentService.setStudentAssignmentStatus({
          id,
          status: "submitted",
        });

      res.status(200).json({
        error: undefined,
        data: parseForResponse(studentAssignment),
        success: true,
      });
    } catch (error) {
      next(error);
    }
  };
}
