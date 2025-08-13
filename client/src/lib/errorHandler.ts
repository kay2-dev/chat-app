import axios from 'axios'

export type ParsedApiError = {
    message: string,
    status?: number
}

export function parsedApiError (error: unknown): ParsedApiError {

    if (axios.isAxiosError(error))
    {
        const status = error.response?.status
        const data = error.response?.data
        const message = data?.message || error.message || "API ERROR"

        return { status, message }
    }

    return { message: 'Unexpected error' }
}