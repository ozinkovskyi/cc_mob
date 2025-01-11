import { createAsyncThunk, createSlice, PayloadAction } from '@reduxjs/toolkit'
import { IGlobalState } from '../../models/storeModels'
import { ISubscriptionState } from '../../models/storeModels/ISubscriptionState'
import {
   cancelSubscription as cancelSubscriptionApi,
   createSubscription as createSubscriptionApi,
   getSubscription as getSubscriptionApi,
   renewSubscription as renewSubscriptionApi,
   updateSubscription as updateSubscriptionApi,
} from '../../services/api/subscriptionApi'
import { SUBSCRIPTION_TYPES } from '../../../constants'

const initialState: ISubscriptionState = {
   selectedOptionType: SUBSCRIPTION_TYPES.ANNUAL,
   currentTab: 0,
   loading: false,
   error: null,
   currentSubscription: null,
   selectedSubscription: null,
   callback: null,
}

export const renewSubscription = createAsyncThunk<
   any, // TODO::add type
   void,
   { rejectValue: string }
>('subscription/renew', async (_, { rejectWithValue }) => {
   try {
      return await renewSubscriptionApi()
   } catch (error: any) {
      console.error('Error renewing subscription:', error)
      return rejectWithValue(
         error.response?.data || error?.data || 'Unknown error'
      )
   }
})

export const updateSubscription = createAsyncThunk<
   any, //  TODO::add type
   any, // TODO::add type
   { rejectValue: string }
>('subscription/update', async (data, { rejectWithValue }) => {
   try {
      return await updateSubscriptionApi(data)
   } catch (error: any) {
      console.error('Error updating subscription:', error)
      return rejectWithValue(
         error.response?.data || error?.data || 'Unknown error'
      )
   }
})

export const createSubscription = createAsyncThunk<
   any, // TODO::add type
   { subscriptionType: string },
   { rejectValue: string }
>('subscription/create', async ({ subscriptionType }, { rejectWithValue }) => {
   try {
      return await createSubscriptionApi(subscriptionType)
   } catch (error: any) {
      console.error('Error creating subscription:', error)
      return rejectWithValue(
         error.response?.data || error?.data || 'Unknown error'
      )
   }
})

export const cancelSubscription = createAsyncThunk<
   any, // TODO::add type
   void,
   { rejectValue: string }
>('subscription/cancel', async (_, { rejectWithValue }) => {
   try {
      return await cancelSubscriptionApi()
   } catch (error: any) {
      console.error('Error canceling subscription:', error)
      return rejectWithValue(
         error.response?.data || error?.data || 'Unknown error'
      )
   }
})

export const getSubscription = createAsyncThunk<
   any, // TODO::add type
   void,
   { rejectValue: string }
>('subscription/get', async (_, { rejectWithValue }) => {
   try {
      return await getSubscriptionApi()
   } catch (error: any) {
      console.error('Error fetching subscription:', error)
      return rejectWithValue(
         error.response?.data || error?.data || 'Unknown error'
      )
   }
})

const subscriptionSlice = createSlice({
   name: 'subscription',
   initialState,
   reducers: {
      setSelectedOptionType: (state, action) => {
         state.selectedOptionType = action.payload
      },
      setOnSubmitCallback: (state, action: PayloadAction<any>) => {
         state.callback = action.payload
      },
      setSelectedSubscription: (state, action: PayloadAction<string>) => {
         state.selectedSubscription = action.payload
      },
      setCurrentTab: (state, action: PayloadAction<number>) => {
         state.currentTab = action.payload
      },
      resetFormState: state => {
         state.selectedSubscription = initialState.selectedSubscription
         state.callback = initialState.callback
         state.error = null
      },
   },
   extraReducers: builder => {
      builder
         .addCase(renewSubscription.pending, state => {
            state.loading = true
            state.error = null
         })
         .addCase(renewSubscription.fulfilled, (state, action) => {
            state.loading = false
            state.currentSubscription = action.payload
            state.error = null
         })
         .addCase(renewSubscription.rejected, (state, action) => {
            state.loading = false
            state.error = action.payload
         })
         .addCase(updateSubscription.pending, state => {
            state.loading = true
            state.error = null
         })
         .addCase(updateSubscription.fulfilled, (state, action) => {
            state.loading = false
            state.currentSubscription = action.payload
            state.error = null
         })
         .addCase(updateSubscription.rejected, (state, action) => {
            state.loading = false
            state.error = action.payload
         })
         .addCase(createSubscription.pending, state => {
            state.loading = true
            state.error = null
         })
         .addCase(createSubscription.fulfilled, (state, action) => {
            state.loading = false
            state.currentSubscription = action.payload
            state.error = null
         })
         .addCase(createSubscription.rejected, (state, action) => {
            state.loading = false
            state.error = action.payload
         })
         .addCase(cancelSubscription.pending, state => {
            state.loading = true
            state.error = null
         })
         .addCase(cancelSubscription.fulfilled, state => {
            state.loading = false
            state.currentSubscription = null
            state.error = null
         })
         .addCase(cancelSubscription.rejected, (state, action) => {
            state.loading = false
            state.error = action.payload
         })
         .addCase(getSubscription.pending, state => {
            state.loading = true
            state.error = null
         })
         .addCase(getSubscription.fulfilled, (state, action) => {
            state.loading = false
            state.currentSubscription = action.payload
            state.error = null
         })
         .addCase(getSubscription.rejected, (state, action) => {
            state.loading = false
            state.error = action.payload
         })
   },
})

export const {
   setSelectedOptionType,
   setCurrentTab,
   setOnSubmitCallback,
   setSelectedSubscription,
   resetFormState,
} = subscriptionSlice.actions

export const selectSubscriptionState = (state: IGlobalState) =>
   state.subscription

export const selectCurrentTab = (state: IGlobalState) =>
   state.subscription.currentTab

export const selectSelectedOptionType = (state: IGlobalState) =>
   state.subscription.selectedOptionType

export default subscriptionSlice.reducer
