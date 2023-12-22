import axios, { AxiosResponse } from 'axios'
import { getAccessToken, setAccessToken } from './authService'
import { AuthResponse } from '../models/response/authResponse'

// const API_URL = 'https://api.becloser.me/api'
const API_URL = 'http://localhost:5000/api'
const api = axios.create({
   baseURL: API_URL,
})

api.interceptors.request.use(async config => {
   console.log('BEFORE getAccessToken')
   console.log(config, 'config<<<<<')
   const token = await getAccessToken()
   console.log(token, 'token<<<<<<<')
   if (token) {
      config.headers.Authorization = `Bearer ${token}`
   }
   return config
})

export const checkAuth = async (): Promise<AxiosResponse<AuthResponse>> => {
   try {
      return await axios.get<AuthResponse>(`${API_URL}/user/refresh`)
   } catch (e) {
      console.error(e)
      return Promise.reject(e)
   }
}

api.interceptors.response.use(
   config => config,
   async error => {
      console.log(error, 'error<<<<<<<<<<<')
      if (error.response.status === 400) {
         return Promise.reject(error.response)
      }

      if (error.response.status === 401) {
         try {
            const originalRequest = error.config
            await checkAuth().then(res => setAccessToken(res.data.accessToken))
            return api.request(originalRequest)
         } catch (e) {
            console.log(e)
         }
      }
      return Promise.reject(error)
   }
)

export default api
