import { api } from "../../../lib/api";
import type { TLoginValues, TRegisterValues } from "../../../lib/zod.schema";
import type { AuthResponseType } from "../types";


export const AuthService = {
    login: (data: TLoginValues) => api.post<AuthResponseType>('/auth/login', data).then((r) => r.data),
    register: (data: TRegisterValues) => api.post('/auth/register', data).then((r) => r.data)
}
