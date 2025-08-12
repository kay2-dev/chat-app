import z from 'zod'

// generate regex to validate email also to prevent XSS and to prevent sql injection
// also for password
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)[a-zA-Z\d]{8,}$/

export const loginSchema = z.object({
    email: z.string().regex(emailRegex, { error: 'Invalid email format' }).optional(),
    username: z.string().max(100).optional(),
    password: z.string().regex(passwordRegex, { error: 'Password must contain at least 8 characters, 1 uppercase letter, 1 lowercase letter, and 1 number' }).min(8, { error: 'Password should not be less than 8 characters' })
}).refine((data) => data.email || data.username, { error: "Email or username is required" })

export const registerSchema = loginSchema.extend({
    email: z.string().regex(emailRegex, { error: 'Invalid email format' }),
    username: z.string().max(100),
    confirmPassword: z.string().regex(passwordRegex).min(8, { error: 'Password should not be less than 8 characters' })
}).refine((data) => data.password === data.confirmPassword, { error: "Passwords must match" })

export type TLoginValues = z.infer<typeof loginSchema>
export type TRegisterValues = z.infer<typeof registerSchema>