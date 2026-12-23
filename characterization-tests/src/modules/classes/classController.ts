import { Router, Request, Response, NextFunction } from "express";
import { ClassService } from "./classService";
import { CreateClassDTO } from "./classDTO";
import { parseForResponse } from "../../shared/utils";

export class ClassController {
  private router: Router;

  constructor(private classService: ClassService) {
    this.router = Router();
    this.setupRoutes();
  }

  getRouter() {
    return this.router;
  }

  private setupRoutes() {
    this.router.post("/classes", this.createClass);
  }

  private createClass = async (
    req: Request,
    res: Response,
    next: NextFunction
  ) => {
    try {
      console.log("HIT");
      const dto = CreateClassDTO.fromRequest(req.body);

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
