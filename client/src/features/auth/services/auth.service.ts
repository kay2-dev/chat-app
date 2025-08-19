import { api } from "../../../lib/api";
import type { TLoginValues, TRegisterValues } from "../../../lib/zod.schema";
import type { LoginResponseType, RegisteresponseType } from "../types";


export const AuthService = {
    login: (data: TLoginValues) => api.post<LoginResponseType>('/auth/login', data).then((r) => r.data),
    register: (data: TRegisterValues) => api.post<RegisteresponseType>('/auth/register', data).then((r) => r.data),
    me: () => api.post('/auth/me').then((r) => r.data),
    logout: () => api.post('/auth/logout').then((r) => r.data)
}
