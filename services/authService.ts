import * as Keychain from 'react-native-keychain'

const ACCESS_TOKEN = 'token'

export const isAuthenticated = async (): Promise<boolean> => {
   const credentials = await Keychain.getGenericPassword()
   return credentials && credentials.username === ACCESS_TOKEN
}

export const setAccessToken = async (token: string) => {
   await Keychain.setGenericPassword(ACCESS_TOKEN, token)
}

export const getAccessToken = async (): Promise<string | null> => {
   const credentials = await Keychain.getGenericPassword()
   if (credentials && credentials.username === ACCESS_TOKEN) {
      return credentials.password
   }
   return null
}

export const clearTokens = async () => {
   await Keychain.resetGenericPassword()
}
