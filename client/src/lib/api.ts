// craete base url
// create axios instance
// create axios interceptor to attach accessToken on request

import axios, { AxiosError, type AxiosInstance } from "axios"
import { TokenService } from "./token"
import { config } from "zod"
import type { RefreshResponseType } from "../features/auth/types"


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

//refrshingToken Queued Token Refresh or broadCastToken Refresh



// first create a kind of state variable where you can track the status of the refresh
// create a refreshSucriberList which stores callbacks this callbacks re-calls the failed requests
// create a suscribeTokenRefesh List which takes a callback function the  add to the refesh list
//  on refeshToken

type TokenRefeshCallBack = (token: string | null) => void

let isRefetching = false

let refreshSucriberList: Array<(token: string | null) => void> = []

const suscribeTokenRefesh = (cb: TokenRefeshCallBack) => {
    refreshSucriberList.push(cb)
}

const onRefreshed = (token: string | null) => {
    refreshSucriberList.forEach((cb) => cb(token))
    refreshSucriberList = []
}

api.interceptors.response.use((res) => res,
    async (error: AxiosError & { config: any }) => {
        const originalRequests = error.config
        if (!originalRequests) return Promise.reject(error)

        if (error.response?.status === 401 && !originalRequests._retry)
        {
            if (isRefetching)
            {
                return new Promise((resolve, reject) => {
                    suscribeTokenRefesh((token) => {
                        if (token)
                        {
                            originalRequests.headers[ 'Authorization' ] = `Bearer ${ token }`
                            resolve(api(originalRequests))
                        } else
                        {
                            reject(error)
                        }
                    })
                })
            }
            isRefetching = true
            originalRequests._retry = true


            try
            {
                const refreshRes = await api.post<RefreshResponseType>('/auth/refesh')
                const newToken = refreshRes.data.accessToken
                onRefreshed(newToken)

                originalRequests.headers[ 'Authorization' ] = `Bearer ${ newToken }`
                return api(originalRequests)
            } catch (refreshError)
            {
                TokenService.clearAccessToken()
                onRefreshed(null)
                window.dispatchEvent(new Event("auth:logout"))
                return Promise.reject(refreshError)
            } finally
            {
                isRefetching = false
            }
        }




    }
)

