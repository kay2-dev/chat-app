import express from 'express'
import cors from 'cors'
import cookieParser from 'cookie-parser'
import { NotFoundErr } from './shared/errorhandler/appErr'
import { globalErrorHandler } from './shared/middleware.ts/globalError.middleware'
import { endPoints } from './shared/constant/endPoints.constants'
import { authRouter } from './modules/auth/auth.routes'


const app = express()


app.use(express.json())
app.use(express.urlencoded({ extended: true }))
app.use(cors({ origin: '*' }))
app.use(cookieParser())



app.all('*', (request, response, next) => {
    next(new NotFoundErr(`Route not found: ${ request.originalUrl }`))
})

app.use(`/api/v1/chat-app/${ endPoints.baseEndPoints.auth }`, authRouter)


app.use(globalErrorHandler)
export default app