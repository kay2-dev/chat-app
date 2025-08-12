import { Response, Request, NextFunction } from "express";
import { BadRequestErr } from "../../shared/errorhandler/appErr";

export const authController = {
    register: async (request: Request, response: Response, next: NextFunction) => {
        try
        {
            response.json(201).json({})
            next()
        } catch (error: any)
        {
            next(new BadRequestErr(error.message));
        }
    },
    login: async (request: Request, response: Response, next: NextFunction) => {
        try
        {
            response.json(201).json({})
            next()
        } catch (error: any)
        {
            next(new BadRequestErr(error.message));
        }
    }
};
