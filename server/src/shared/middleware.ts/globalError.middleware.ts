import { NextFunction, Request, Response } from "express";
import { AppErr } from "../errorhandler/appErr";

// study more on globaal error handling in express
export const globalErrorHandler = (err: any, request: Request, response: Response, next: NextFunction) => {

    if (err instanceof AppErr)
    {
        return response.status(err.statusCode).json({
            status: "error",
            message: err.message,
            cause: err.cause,
            stack: err.stack,
        });
    }
    return response.status(500).json({
        status: "error",
        message: "Internal Server Error"
    });
}