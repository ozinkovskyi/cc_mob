import AsyncStorage from '@react-native-async-storage/async-storage'

const ACCESS_TOKEN_KEY = 'accessToken'

export const isAuthenticated = async (): Promise<boolean> => {
   const token = await AsyncStorage.getItem(ACCESS_TOKEN_KEY)
   return token !== null
}

export const setAccessToken = async (token: string) => {
   await AsyncStorage.setItem(ACCESS_TOKEN_KEY, token)
}

export const getAccessToken = async (): Promise<string | null> =>
   await AsyncStorage.getItem(ACCESS_TOKEN_KEY)

export const clearTokens = async () => {
   await AsyncStorage.removeItem(ACCESS_TOKEN_KEY)
}
