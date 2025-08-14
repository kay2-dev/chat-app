import { api } from "../../../lib/api";
import type { TLoginValues, TRegisterValues } from "../../../lib/zod.schema";
import type { LoginResponseType } from "../types";


export const AuthService = {
    login: (data: TLoginValues) => api.post<LoginResponseType>('/auth/login', data).then((r) => r.data),
    register: (data: TRegisterValues) => api.post('/auth/register', data).then((r) => r.data),
    me: () => api.post('/auth/me').then((r) => r.data)
}
