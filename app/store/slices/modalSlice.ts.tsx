import { IModalState } from '../../models/storeModels/IModal'
import { createSelector, createSlice, PayloadAction } from '@reduxjs/toolkit'
import { IGlobalState } from '../../models/storeModels'

const initialState: IModalState = {
   message: {
      isDeleteOpen: false,
   },
}

const modalsSlice = createSlice({
   name: 'modal',
   initialState,
   reducers: {
      toggleMessageModal: (state, action: PayloadAction<boolean>) => {
         state.message.isDeleteOpen = action.payload
      },
   },
})

export const selectIsDeleteOpen = createSelector(
   (state: IGlobalState) => state,
   (state: IGlobalState) => state.modal.message.isDeleteOpen
)
export const { toggleMessageModal } = modalsSlice.actions
export default modalsSlice.reducer
