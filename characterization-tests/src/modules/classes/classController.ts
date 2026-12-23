import { Router, Request, Response, NextFunction } from "express";
import { ClassService } from "./classService";
import { CreateClassDTO, FindClassByNameDTO } from "./classDTO";
import { parseForResponse } from "../../shared/utils";
import { ErrorHandler } from "../../shared/errorExceptionHandler";

const Errors = {
  ClassAlreadyExists: "ClassAlreadyExists",
};

export class ClassController {
  private router: Router;

  constructor(
    private classService: ClassService,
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
    this.router.post("/classes", this.createClass);
  }

  private setupErrorHandler() {
    this.router.use(this.errorHandler);
  }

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
}
