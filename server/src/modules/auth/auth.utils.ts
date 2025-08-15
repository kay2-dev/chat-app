import jwt from 'jsonwebtoken'
import { appConfig } from "../../config/confilg"

export const jwtHandler = {
    generateToken: (id: number) => {

        const accessToken = jwt.sign({ id }, appConfig.jwtSecret, { expiresIn: '15m' })
        const refreshToken = jwt.sign({ id }, appConfig.jwtSecret, { expiresIn: '7d', algorithm: "HS384" })
        return { refreshToken, accessToken }
    },
    verify: (token: string) => {
        const decode = jwt.verify(token, appConfig.jwtSecret)
        return decode
    }
}