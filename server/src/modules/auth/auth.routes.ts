import { Router } from 'express'
import { authController } from './auth.controller'
import { endPoints } from '../../shared/constant/endPoints.constants'
import { validateIncomingData } from '../../shared/middleware.ts/validateIncomingData.middelware'
import { baseSchema, registerSchema } from '../../shared/lib/zod.schemas'
import { authMiddileware } from './auth.middleware'

export const authRouter = Router()


authRouter.post(endPoints.auth.register, validateIncomingData(registerSchema), authController.register)
authRouter.post(endPoints.auth.login, validateIncomingData(baseSchema), authController.login)
authRouter.post(endPoints.auth.me, authMiddileware, authController.getCurrentlyLoggedInUser)
authRouter.post(endPoints.auth.logout, authController.logOut)
authRouter.post(endPoints.auth.refresh, authController.refresh)