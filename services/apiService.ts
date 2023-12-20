import axios from 'axios'
import { getAccessToken, setAccessToken } from './authService'
import { checkAuth } from './api/userApi'
import Config from 'react-native-config'

const API_URL = Config.API_URL

const api = axios.create({
   baseURL: API_URL,
})

api.interceptors.request.use(async config => {
   const token = await getAccessToken()
   if (token) {
      config.headers.Authorization = `Bearer ${token}`
   }
   return config
})

api.interceptors.response.use(
   config => config,
   async error => {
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
