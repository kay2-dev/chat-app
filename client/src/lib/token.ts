// we are creating the token service where we can get token setToken and clearToken
// we are storing token in the in memory and we are using localstoage for fall back
// the best way to make it secure is to use http onlyToken

const StorageKey = 'accessToken'
let inMemoryToken: string | null = null

export const TokenService = {
    getAccessToken: () => {
        if (inMemoryToken) return inMemoryToken
        try
        {
            const localstoageToken = localStorage.getItem(StorageKey)
            if (localstoageToken) inMemoryToken = localstoageToken
        } catch 
        {
            return null
        }
    },

    setAccessToken: (token: string) => {
        inMemoryToken = token

        try
        {
            localStorage.setItem(StorageKey, token)
        } catch
        {
            return null
        }
    },

    clearAccessToken: () => {
        inMemoryToken = null

        try
        {
            localStorage.removeItem(StorageKey)
        } catch
        {
            return null
        }
    }

}
