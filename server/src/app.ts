import express from 'express'
import cors from 'cors'
import cookieParser from 'cookie-parser'
import { NotFoundErr } from './shared/errorhandler/appErr'
import { globalErrorHandler } from './shared/middleware.ts/globalError.middleware'
import { endPoints } from './shared/constant/endPoints.constants'
import { authRouter } from './modules/auth/auth.routes'
import { appConfig } from './config/confilg'


const app = express()


app.use(express.json())
app.use(express.urlencoded({ extended: true }))
app.use(cors({ origin: appConfig.origin, credentials: true }))
app.use(cookieParser())




app.use(`/api/v1/chat-app/${ endPoints.baseEndPoints.auth }`, authRouter)

// app.all('*', (request, response, next) => {
//     next(new NotFoundErr(`Route not found: `))
// })

app.use(globalErrorHandler)
export default app