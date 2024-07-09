import {
   deleteUser,
   getUser,
   login,
   loginApple,
   logout,
   registration,
} from '../../services/api/userApi'
import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import { clearTokens, setAccessToken } from '../../services/authService'
import { AuthResponse } from '../../models/response/authResponse'
import { IUserState } from '../../models/storeModels/IUser'
import { IGlobalState } from '../../models/storeModels'
import { checkAuth } from '../../services/apiService'
import * as AppleAuthentication from 'expo-apple-authentication'

const initialState: IUserState = {
   user: null,
   loading: false,
   error: null,
}

export const registerUser = createAsyncThunk<
   AuthResponse,
   { email: string; password: string },
   { rejectValue: string }
>('user/register', async (payload, { rejectWithValue }) => {
   try {
      const response = await registration(payload.email, payload.password)
      await setAccessToken(response.data.accessToken)
      return response.data
   } catch (error: any) {
      return rejectWithValue(error.response?.data || error?.data)
   }
})

export const loginUser = createAsyncThunk<
   AuthResponse,
   { email: string; password: string },
   { rejectValue: string }
>('user/login', async (payload, { rejectWithValue }) => {
   try {
      const response = await login(payload.email, payload.password)
      await setAccessToken(response.data.accessToken)
      return response.data
   } catch (error: any) {
      return rejectWithValue(error.response?.data)
   }
})

export const fetchUser = createAsyncThunk('user/fetchUser', async () => {
   const response = await getUser()
   return response.data
})

export const loginAppleUser = createAsyncThunk<
   AuthResponse,
   {
      identityToken: string
      fullName: AppleAuthentication.AppleAuthenticationFullName
   },
   { rejectValue: string }
>(
   'user/loginApple',
   async ({ identityToken, fullName }, { rejectWithValue }) => {
      try {
         const response = await loginApple(identityToken, fullName)
         await setAccessToken(response.data.accessToken)
         return response.data
      } catch (error: any) {
         return rejectWithValue(error.response?.data)
      }
   }
)

export const logoutUser = createAsyncThunk('user/logout', async () => {
   await logout()
   await clearTokens()
})

export const deleteAccount = createAsyncThunk('user/delete', async () => {
   await deleteUser()
   await clearTokens()
})

export const checkAuthUser = createAsyncThunk(
   'user/checkAuth',
   async (_, { rejectWithValue }) => {
      try {
         const response = await checkAuth()
         await setAccessToken(response.data.accessToken)
         return response.data
      } catch (error: any) {
         return rejectWithValue(error.response?.data)
      }
   }
)

const userSlice = createSlice({
   name: 'user',
   initialState,
   reducers: {
      clearError: state => {
         state.error = null
      },
   },
   extraReducers: builder => {
      builder
         .addCase(checkAuthUser.pending, state => {
            state.loading = true
            state.error = null
         })
         .addCase(checkAuthUser.fulfilled, (state, action) => {
            state.user = action.payload.user
            state.loading = false
            state.error = null
         })
         .addCase(checkAuthUser.rejected, (state, action) => {
            state.user = null
            state.loading = false
            // state.error = action.payload
         })
         .addCase(registerUser.pending, state => {
            state.loading = true
            state.error = null
         })
         .addCase(registerUser.fulfilled, (state, action) => {
            state.user = action.payload.user
            state.loading = false
            state.error = null
         })
         .addCase(registerUser.rejected, (state, action: any) => {
            state.loading = false
            state.error = action.payload
         })
         .addCase(loginUser.pending, state => {
            state.loading = true
            state.error = null
         })
         .addCase(loginUser.fulfilled, (state, action) => {
            state.user = action.payload.user
            state.loading = false
            state.error = null
         })
         .addCase(loginUser.rejected, (state, action: any) => {
            state.loading = false
            state.error = action.payload
         })
         .addCase(fetchUser.pending, state => {
            state.loading = true
            state.error = null
         })
         .addCase(fetchUser.fulfilled, (state, action) => {
            state.user = action.payload
            state.loading = false
            state.error = null
         })
         .addCase(fetchUser.rejected, (state, action: any) => {
            state.loading = false
            state.error = action.payload
         })
         .addCase(loginAppleUser.pending, state => {
            state.loading = true
            state.error = null
         })
         .addCase(loginAppleUser.fulfilled, (state, action) => {
            state.user = action.payload.user
            state.loading = false
            state.error = null
         })
         .addCase(loginAppleUser.rejected, (state, action: any) => {
            state.loading = false
            state.error = action.payload
         })
         .addCase(logoutUser.pending, state => {
            state.loading = true
            state.error = null
         })
         .addCase(logoutUser.fulfilled, state => {
            state.user = null
            state.loading = false
            state.error = null
         })
         .addCase(logoutUser.rejected, (state, action: any) => {
            state.error = action.payload
         })
         .addCase(deleteAccount.pending, state => {
            state.loading = true
            state.error = null
         })
         .addCase(deleteAccount.fulfilled, state => {
            state.user = null
            state.loading = false
            state.error = null
         })
         .addCase(deleteAccount.rejected, (state, action: any) => {
            state.loading = false
            state.error = action.payload
         })
   },
})

export const { clearError } = userSlice.actions
export const selectLoading = (state: IGlobalState) => state.user.loading
export const selectError = (state: IGlobalState) => state.user.error
export const selectUser = (state: IGlobalState) => state.user.user

export default userSlice.reducer
