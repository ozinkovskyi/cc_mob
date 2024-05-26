import { createSelector, createSlice, PayloadAction } from '@reduxjs/toolkit'
import { IGlobalState } from '../../models/storeModels'
import { IReportState } from '../../models/storeModels/IReport'

const initialState: IReportState = {
   error: null,
   isDisabled: true,
   callback: null,
}

const reportSlice = createSlice({
   name: 'report',
   initialState,
   reducers: {
      setOnSubmitCallback: (state, action: PayloadAction<any>) => {
         state.callback = action.payload
      },
      setIsDisabled: (state, action: PayloadAction<boolean>) => {
         state.isDisabled = action.payload
      },
   },
})

export const { setOnSubmitCallback, setIsDisabled } = reportSlice.actions

export const selectReport = createSelector(
   (state: IGlobalState) => state,
   (state: IGlobalState) => state.report
)

export default reportSlice.reducer
