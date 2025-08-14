
export type User = {
    id: number,
    email: string,
    username?: string
}

export type AuthResponseType = {
    accessToken: string
}

export type LoginResponseType = {
    user: User
    accessToken: string
}

export type RegisteresponseType = {
    user: User
    accessToken: string
}