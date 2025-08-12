

// this function valadte the incoming data against provided schema
// parametes schema  and request, res, next

import { NextFunction, Request, Response } from "express";
import { ZodObject } from "zod";

const validateIncomingData = (schema: ZodObject) => (request: Request, response: Response, next: NextFunction) => {
    try
    {
        const parsedData = schema.safeParse(request.body)

        if (parsedData.error)
        {
            throw new Error(parsedData.error.message)
        } else
        {
            next()
        }
    } catch (error: any)
    {
        response.status(400).json({ error: error.message })
    }

}