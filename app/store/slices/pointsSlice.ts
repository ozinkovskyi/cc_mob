import { createAsyncThunk, createSlice, PayloadAction } from '@reduxjs/toolkit'
import { IGlobalState } from '../../models/storeModels'
import {
   IPointsState,
   PointsPurchaseOption,
} from '../../models/storeModels/IPointsState'
import { fetchPoints, purchasePoints } from '../../services/api/pointsApi'

const initialState: IPointsState = {
   loading: false,
   error: null,
   balance: 10,
   selectedPointsType: null,
   callback: null,
}

export const getPointsBalance = createAsyncThunk<
   number,
   void,
   { rejectValue: string }
>('points/getBalance', async (_, { rejectWithValue }) => {
   try {
      const response = await fetchPoints()
      return response.balance
   } catch (error: any) {
      console.error('Error in getPointsBalance:', error)
      return rejectWithValue(
         error.response?.data || error?.data || 'Unknown error'
      )
   }
})

export const buyPoints = createAsyncThunk<
   any,
   { pointsType: PointsPurchaseOption },
   { rejectValue: string }
>('points/buy', async (payload, { rejectWithValue }) => {
   try {
      const response = await purchasePoints(payload.pointsType)
      return response.balance
   } catch (error: any) {
      console.error('Error in buyPoints:', error)
      return rejectWithValue(
         error.response?.data || error?.data || 'Unknown error'
      )
   }
})

const pointsSlice = createSlice({
   name: 'points',
   initialState,
   reducers: {
      setOnSubmitCallback: (state, action: PayloadAction<any>) => {
         state.callback = action.payload
      },
      setSelectedPointsType: (state, action: PayloadAction<any>) => {
         state.selectedPointsType = action.payload
      },
      resetPointsState: state => {
         state.selectedPointsType = initialState.selectedPointsType
         state.callback = initialState.callback
         state.error = null
      },
   },
   extraReducers: builder => {
      builder
         .addCase(getPointsBalance.pending, state => {
            state.loading = true
            state.error = null
         })
         .addCase(getPointsBalance.fulfilled, (state, action) => {
            state.loading = false
            state.balance = action.payload
            state.error = null
         })
         .addCase(getPointsBalance.rejected, (state, action) => {
            state.loading = false
            state.error = action.payload
         })
         .addCase(buyPoints.pending, state => {
            state.loading = true
            state.error = null
         })
         .addCase(buyPoints.fulfilled, (state, action) => {
            state.loading = false
            state.balance = action.payload
            state.error = null
         })
         .addCase(buyPoints.rejected, (state, action) => {
            state.loading = false
            state.error = action.payload
         })
   },
})

export const { setOnSubmitCallback, setSelectedPointsType, resetPointsState } =
   pointsSlice.actions

export const selectPointsState = (state: IGlobalState) => state.points

export default pointsSlice.reducer
