import { UnauthorizedErr } from "../../shared/errorhandler/appErr"
import { UserRepository } from "./auth.repository"
import { NewUser, TUser } from "./auth.types"
import bcrypt from 'bcryptjs'
import { jwtHandler } from "./auth.utils"





const userRepository = new UserRepository()

export const authService = {
    register: async (data: NewUser) => {
        try
        {
            const hashPassword = await bcrypt.hash(data.password, 10)
            await userRepository.create({ ...data, password: hashPassword })
            return
        } catch (error)
        {
            throw error
        }
    },
    login: async (data: TUser) => {
        try
        {
            const usersFound = await userRepository.findByEmail(data.email)
            const [ userFound ] = usersFound
            const isAuthDetailsValid = usersFound.length !== 0 && await bcrypt.compare(data.password, userFound.password)
            if (!isAuthDetailsValid) return new UnauthorizedErr('Invalid Login credentials')

            const { refreshToken, acessToken } = jwtHandler.generateToken(userFound.id)
            return { refreshToken, acessToken }

        } catch (error)
        {
            throw error
        }
    }
}