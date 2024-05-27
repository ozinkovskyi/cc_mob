import { checkOldPass, updatePass } from '../../services/api/passApi'
import { AuthResponse } from '../../models/response/authResponse'
import { createAsyncThunk, createSlice, PayloadAction } from '@reduxjs/toolkit'
import { IPassState } from '../../models/storeModels/IPass'
import { IGlobalState } from '../../models/storeModels'

const initialState: IPassState = {
   isMatched: false,
   loading: false,
   error: null,
   isDisabled: true,
   callback: null,
   newPassword: null,
   confirmNewPassword: null,
}

export const checkPassword = createAsyncThunk<
   any,
   { password: string },
   { rejectValue: string }
>('password/check', async (payload, { rejectWithValue }) => {
   try {
      const response = await checkOldPass(payload.password)
      return response.data
   } catch (error: any) {
      return rejectWithValue(error.data.message)
   }
})

export const changePassword = createAsyncThunk<
   AuthResponse,
   { password: string; hint?: string },
   { rejectValue: string }
>('password/change', async (payload, { rejectWithValue }) => {
   try {
      const response = await updatePass(payload)
      return response.data
   } catch (error: any) {
      return rejectWithValue(error.response?.data)
   }
})

const passSlice = createSlice({
   name: 'password',
   initialState,
   reducers: {
      setOnSubmitCallback: (state, action: PayloadAction<any>) => {
         state.callback = action.payload
      },
      setIsDisabled: (state, action: PayloadAction<boolean>) => {
         state.isDisabled = action.payload
      },
      setNewPassword: (state, action: PayloadAction<string>) => {
         state.newPassword = action.payload
      },
      setConfirmNewPassword: (state, action: PayloadAction<string>) => {
         state.confirmNewPassword = action.payload
         state.isMatched = state.newPassword === action.payload
      },
      resetFormState: state => {
         state.isDisabled = initialState.isDisabled
         state.callback = initialState.callback
      },
      resetAllStates: state => {
         state.callback = initialState.callback
         state.isDisabled = initialState.isDisabled
         state.newPassword = initialState.newPassword
         state.confirmNewPassword = initialState.confirmNewPassword
         state.isMatched = initialState.isMatched
      },
   },
   extraReducers: builder => {
      builder
         .addCase(checkPassword.pending, state => {
            state.isMatched = false
            state.loading = true
            state.error = null
         })
         .addCase(checkPassword.fulfilled, (state, action: any) => {
            state.isMatched = action.payload.success
            state.loading = false
            state.error = null
         })
         .addCase(checkPassword.rejected, (state, action: any) => {
            state.loading = false
            state.isMatched = false
            state.error = action.payload
         })
         .addCase(changePassword.pending, state => {
            state.loading = true
            state.error = null
         })
         .addCase(changePassword.fulfilled, (state, action) => {
            state.loading = false
            state.error = null
         })
         .addCase(changePassword.rejected, (state, action: any) => {
            state.loading = false
            state.error = action.payload
         })
   },
})

export const {
   setOnSubmitCallback,
   setIsDisabled,
   setNewPassword,
   setConfirmNewPassword,
   resetFormState,
   resetAllStates,
} = passSlice.actions

export const selectPasswordStates = (state: IGlobalState) => state.password

export default passSlice.reducer
