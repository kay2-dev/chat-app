import { Response, Request, NextFunction } from "express";
import { BadRequestErr } from "../../shared/errorhandler/appErr";
import { authService } from "./auth.service";
import { NewUser, TUser } from "./auth.types";





export const authController = {
    register: async (request: Request, response: Response, next: NextFunction) => {
        try
        {
            await authService.register(request.body as NewUser)
            response.status(201).json({ message: 'success' })
            next()
        } catch (error: any)
        {
            next(new BadRequestErr(error));
        }
    },
    login: async (request: Request, response: Response, next: NextFunction) => {
        try
        {
            const { refreshToken, acessToken } = await authService.login(request.body as TUser)
            response.cookie
            response.status(201).json({})
            next()
        } catch (error: any)
        {
            next(new BadRequestErr(error.message));
        }
    }
};
