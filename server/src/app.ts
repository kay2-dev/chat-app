import express from 'express'
import cors from 'cors'
import cookieParser from 'cookie-parser'
import { NotFoundErr } from './shared/errorhandler/appErr'
import { globalErrorHandler } from './shared/middleware.ts/globalError.middleware'


const app = express()


app.use(express.json())
app.use(express.urlencoded({ extended: true }))
app.use(cors({ origin: '*' }))
app.use(cookieParser())

app.all('*', (request, response, next) => {
    next(new NotFoundErr(`Route not found: ${ request.originalUrl }`))
})

app.use(globalErrorHandler)
export default app