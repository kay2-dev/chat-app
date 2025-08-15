import { Response, Request, NextFunction } from "express";
import { BadRequestErr, UnauthorizedErr } from "../../shared/errorhandler/appErr";
import { authService } from "./auth.service";
import { NewUser, TUser } from "./auth.types";
import { cookieOption } from "../../shared/constant/config.constant";
import { jwtHandler } from "./auth.utils";
import { JwtPayload } from "jsonwebtoken";





export const authController = {
    register: async (request: Request, response: Response, next: NextFunction) => {
        try
        {
            await authService.register(request.body as NewUser)
            response.status(201).json({ message: 'success' })
            next()
        } catch (error: any)
        {
            console.log(error.cause.error)
            next(new BadRequestErr(error));
        }
    },
    login: async (request: Request, response: Response, next: NextFunction) => {
        try
        {
            const { refreshToken, acessToken, userDetails } = await authService.login(request.body as TUser)

            response.cookie('refreshToken', refreshToken, cookieOption).status(201).json({
                message: 'Login succesful',
                accesToken: acessToken,
                user: userDetails
            })
            next()
        } catch (error: any)
        {
            next(new BadRequestErr(error.message));
        }
    },
    getCurrentlyLoggedInUser: async (request: Request, response: Response, next: NextFunction) => {
        try
        {
            const loggedInUser = await authService.getCurrentlyLoggedInUser(request.user! as JwtPayload)
            response.status(200).json({
                user: loggedInUser
            })
            next()
        } catch (error: any)
        {
            next(new UnauthorizedErr(error.message))
        }
    },
    refresh: async (request: Request, response: Response, next: NextFunction) => {
        try
        {
            const refreshTokenInCookie = request.cookies?.refreshToken
            if (!refreshTokenInCookie)
                throw new BadRequestErr('bad request')

            const payLoad = jwtHandler.verify(refreshTokenInCookie) as JwtPayload
            const { acessToken, refreshToken } = jwtHandler.generateToken(payLoad.id)
            response.cookie('refreshToken', refreshToken, cookieOption).status(200).json({ accessToken: acessToken })

            next()
        } catch (error: any)
        {
            next(new BadRequestErr(error.message))
        }
    },
    logOut: async (request: Request, response: Response, next: NextFunction) => {
        try
        {
            response.cookie('refreshToken', '', cookieOption).status(200).json({ message: "LoggOut Succesfull" })
            next()
        } catch (error: any)
        {
            next(new BadRequestErr(error.message))
        }
    }
};
