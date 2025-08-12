import z from "zod"


const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[\W_]).{6,}$/;

export const baseSchema = z.object({
    username: z.string().min(2).max(100).optional(),
    email: z.string().email().optional(),
    password: z.string().min(6).max(100).regex(passwordRegex, "Password must contain uppercase, lowercase, number, and special character"),
}).refine((data) => data.email || data.username, { message: "Either username or email is required", path: [ 'username', 'email' ] })


export const registerSchema = baseSchema.extend({
    username: z.string().min(2).max(100),
    email: z.string().email(),
    confirmPassword: z.string().min(6).max(100),
}).refine((data) => data.password === data.confirmPassword, { message: "Passwords do not match", path: [ 'confirmPassword' ] })