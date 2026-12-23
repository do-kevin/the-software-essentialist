import type { Request, Response, NextFunction } from "express";
import { InvalidRequestBodyException } from "./exceptions";

export type ErrorHandler = (
  error: Error,
  req: Request,
  res: Response,
  next: NextFunction
) => Response;

export class ErrorExceptionHandler {
  public handle(
    error: Error,
    req: Request,
    res: Response,
    next: NextFunction
  ): Response {
    if (error instanceof InvalidRequestBodyException) {
      return res.status(400).json({
        error: "ValidationError",
        data: undefined,
        success: false,
        message: error.message,
      });
    }

    return res.status(500).json({
      error: "ServerError",
      data: undefined,
      success: false,
      message: error.message,
    });
  }
}
