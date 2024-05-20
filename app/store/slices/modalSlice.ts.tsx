import { IModalState } from '../../models/storeModels/IModal'
import { createSlice, PayloadAction } from '@reduxjs/toolkit'

const initialState: IModalState = {
   isVisible: false,
   type: null,
   onPress: null,
   text: null,
   title: null,
}

const modalsSlice = createSlice({
   name: 'modal',
   initialState,
   reducers: {
      openModal: (state, action: PayloadAction<IModalState>) => {
         state.onPress = action.payload.onPress
         state.isVisible = action.payload.isVisible
         state.text = action.payload.text
         state.title = action.payload.title
         state.type = action.payload.type
      },
      closeModal: state => {
         state.onPress = initialState.onPress
         state.isVisible = initialState.isVisible
         state.text = initialState.text
         state.title = initialState.title
         state.type = initialState.type
      },
   },
})
export const { openModal, closeModal } = modalsSlice.actions
export default modalsSlice.reducer
