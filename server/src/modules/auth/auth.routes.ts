import { Router } from 'express'
import { authController } from './auth.controller'
import { endPoints } from '../../shared/constant/endPoints.constants'

export const authRouter = Router()


authRouter.post(endPoints.auth.register, authController.register)
authRouter.post(endPoints.auth.login, authController.login)
