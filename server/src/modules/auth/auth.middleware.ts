// steps authmiddileware.
// req.authoriaztion.acesstokn
// check if it is not empty if it is empty
// verify or decode
// add result to request object

import { NextFunction, Request, Response } from 'express'
import { JwtPayload } from 'jsonwebtoken'
import { BadRequestErr } from '../../shared/errorhandler/appErr'
import { jwtHandler } from './auth.utils'

declare global {
    namespace Express {
        interface Request {
            user?: string | JwtPayload
        }
    }
}


export const authMiddileware = (request: Request, response: Response, next: NextFunction) => {
    try
    {
        const authHeader = request.headers.authorization
        if (!authHeader || !authHeader.startsWith('Bearer ')) throw (new BadRequestErr('Bad request'))

        const acessToken = authHeader.split(" ")[ 1 ]

        const decodedValue = jwtHandler.verify(acessToken)
        request.user = decodedValue

        next()
    } catch (error)
    {
        next(error)
    }
}