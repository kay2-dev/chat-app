import z from "zod"


const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)[a-zA-Z\d]{8,}$/

export const baseSchema = z.object({
    username: z.string().optional(),
    email: z.string().email().optional(),
    password: z.string().min(6).max(100).regex(passwordRegex, "Password must contain uppercase, lowercase, number, and special character"),
})


export const registerSchema = baseSchema.extend({
    username: z.string().min(2).max(100),
    email: z.string().email(),
    confirmPassword: z.string().min(6).max(100),
}).refine((data) => data.password === data.confirmPassword, { message: "Passwords do not match", path: [ 'confirmPassword' ] })