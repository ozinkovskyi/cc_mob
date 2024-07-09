import { API_URL } from '@env'
import { AuthResponse } from '../../models/response/authResponse'
import axios, { AxiosResponse } from 'axios'
import * as AppleAuthentication from 'expo-apple-authentication'
import api from '../apiService'

export const registration = async (
   email: string,
   password: string
): Promise<AxiosResponse<AuthResponse>> => {
   try {
      return await api.post<AuthResponse>('/user/registration', {
         email,
         password,
      })
   } catch (e) {
      console.error(e)
      return await Promise.reject(e)
   }
}

export const login = async (
   email: string,
   password: string
): Promise<AxiosResponse<AuthResponse>> => {
   try {
      return await api.post<AuthResponse>('/user/login', {
         email,
         password,
      })
   } catch (e) {
      console.error(e)
      return await Promise.reject(e)
   }
}

export const loginApple = async (
   identityToken: string,
   fullName: AppleAuthentication.AppleAuthenticationFullName
): Promise<AxiosResponse<AuthResponse>> => {
   try {
      return await api.post<AuthResponse>('/user/login/apple', {
         identityToken,
         fullName,
      })
   } catch (e) {
      console.error(e)
      return await Promise.reject(e)
   }
}

export const logout = async (): Promise<void> => {
   try {
      return await api.post('/user/logout')
   } catch (e) {
      console.error(e)
      return await Promise.reject(e)
   }
}

export const sendReport = async (description: string, title: string) => {
   try {
      return await api.post('/report', {
         title,
         description,
      })
   } catch (e) {
      console.error(e)
      return await Promise.reject(e)
   }
}

export const activateAccount = async (link: string): Promise<AxiosResponse> => {
   try {
      return await axios.get<AuthResponse>(`${API_URL}/user/activate/${link}`)
   } catch (e) {
      console.error(e)
      return await Promise.reject(e)
   }
}

export const resetPass = async (token: string, newPassword: string) => {
   try {
      return await api.post('/user/reset', {
         token,
         newPassword,
      })
   } catch (e) {
      console.error(e)
      return await Promise.reject(e)
   }
}

export const checkMail = async (email: string) => {
   try {
      return await api.get(`/user/recovery`, {
         params: {
            email,
         },
      })
   } catch (e) {
      console.error(e)
      return await Promise.reject(e)
   }
}

export const getUser = async () => {
   try {
      return await api.get(`/user`, {})
   } catch (e) {
      console.error(e)
      return await Promise.reject(e)
   }
}

export const deleteUser = async (): Promise<AxiosResponse> => {
   try {
      return await api.delete('/user')
   } catch (e) {
      console.error(e)
      return await Promise.reject(e)
   }
}
