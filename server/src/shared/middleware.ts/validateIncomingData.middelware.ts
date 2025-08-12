

// this function valadte the incoming data against provided schema
// parametes schema  and request, res, next

import { NextFunction, Request, Response } from "express";
import { ZodObject } from "zod";
import { BadRequestErr } from "../errorhandler/appErr";

export const validateIncomingData = (schema: ZodObject) => (request: Request, response: Response, next: NextFunction) => {
    try
    {
        const parsedData = schema.safeParse(request.body)

        if (parsedData.error)
        {
            next(new BadRequestErr(parsedData.error.message))
        } else
        {
            next()
        }
    } catch (error: any)
    {
        next(new BadRequestErr(error.message))
    }

}