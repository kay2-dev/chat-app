// craete base url
// create axios instance
// create axios interceptor to attach accessToken on request

import axios from "axios"
import { TokenService } from "./token"


const baseURL = "http://localhost:3000/api/v1/chat-app"

export const api = axios.create({
    baseURL,
    withCredentials: true
})

api.interceptors.request.use((config) => {
    const token = TokenService.getAccessToken()
    if (token && config.headers)
        config.headers.Authorization = `Bearer ${ token }`
    return config

})

