import {
   createAsyncThunk,
   createSelector,
   createSlice,
   PayloadAction,
} from '@reduxjs/toolkit'
import { IGlobalState } from '../../models/storeModels'
import {
   IAddLikedMessageParams,
   ILikedMessage,
   ILikedState,
} from '../../models/storeModels/ILiked'
import {
   deleteLikedMessage,
   deleteLikedMessages,
   getAllLikedMessages,
   postLiked,
} from '../../services/api/likedApi'

const initialState: ILikedState = {
   likedMessages: [],
   selectedLikedMessageIds: [],
   likedMessageIds: [],
   selectedLikedMessage: {
      id: '',
      user_id: '',
      conversation_id: '',
      message_id: '',
      messageCreatedAt: '',
      text: '',
      createdAt: '',
      updatedAt: '',
      interlocutor_name: '',
   },
   loading: false,
   error: null,
}

export const fetchLikedMessages = createAsyncThunk(
   'liked/fetchLikedMessages',
   async (data, { rejectWithValue }) => {
      try {
         const response = await getAllLikedMessages()
         return response.data as ILikedMessage[]
      } catch (error) {
         return rejectWithValue('Failed to fetch messages')
      }
   }
)

export const addLikedMessage = createAsyncThunk(
   'liked/addMessage',
   async (data: IAddLikedMessageParams) => {
      try {
         const response = await postLiked(data)
         return response.data as ILikedMessage
      } catch (error) {
         throw new Error('Failed to add liked message')
      }
   }
)

export const removeLikedMessage = createAsyncThunk(
   'liked/removeMessage',
   async (messageId: string, { rejectWithValue }) => {
      try {
         const response = await deleteLikedMessage(messageId)
         return response.data as ILikedMessage
      } catch (error) {
         return rejectWithValue('Failed to remove message')
      }
   }
)

export const removeLikedMessages = createAsyncThunk(
   'liked/removeMessages',
   async (data: string[], { rejectWithValue }) => {
      try {
         const response = await deleteLikedMessages(data)
         return response.data as ILikedMessage
      } catch (error) {
         return rejectWithValue('Failed to remove message')
      }
   }
)

const likedSlice = createSlice({
   name: 'liked',
   initialState,
   reducers: {
      selectLikedMessage: (state, action: PayloadAction<ILikedMessage>) => {
         state.selectedLikedMessage = action.payload
      },
      removeItemFromSelectedLikedMessageIds: (
         state,
         action: PayloadAction<string>
      ) => {
         state.selectedLikedMessageIds = state.selectedLikedMessageIds.filter(
            item => item !== action.payload
         )
      },
      addItemToSelectedLikedMessageIds: (
         state,
         action: PayloadAction<string>
      ) => {
         state.selectedLikedMessageIds.push(action.payload)
      },
      clearSelectedLikedMessageIds: state => {
         state.selectedLikedMessageIds = []
      },
   },
   extraReducers: builder => {
      builder
         .addCase(fetchLikedMessages.pending, state => {
            state.loading = true
            state.error = null
         })
         .addCase(
            fetchLikedMessages.fulfilled,
            (state, action: PayloadAction<ILikedMessage[]>) => {
               state.loading = false
               state.error = null
               state.likedMessages = action.payload
               state.likedMessageIds = action.payload.map(
                  ({ message_id }) => message_id
               )
            }
         )
         .addCase(
            fetchLikedMessages.rejected,
            (state, action: PayloadAction<any>) => {
               state.loading = false
               state.error = action.payload
               // state.likedMessages = []
            }
         )
         .addCase(addLikedMessage.pending, state => {
            state.loading = true
            state.error = null
         })
         .addCase(
            addLikedMessage.fulfilled,
            (state, action: PayloadAction<ILikedMessage>) => {
               state.loading = false
               state.error = null
               state.likedMessages.push(action.payload)
            }
         )
         .addCase(
            addLikedMessage.rejected,
            (state, action: PayloadAction<any>) => {
               state.loading = false
               state.error = action.payload
            }
         )
         .addCase(removeLikedMessage.pending, state => {
            state.loading = true
            state.error = null
         })
         .addCase(
            removeLikedMessage.fulfilled,
            (state, action: PayloadAction<any>) => {
               state.loading = false
               state.error = null
               state.likedMessages = state.likedMessages.filter(
                  message => message.id !== action.payload.messageId
               )
            }
         )
         .addCase(
            removeLikedMessage.rejected,
            (state, action: PayloadAction<any>) => {
               state.loading = false
               state.error = action.payload
            }
         )
         .addCase(removeLikedMessages.pending, state => {
            state.loading = true
         })
         .addCase(
            removeLikedMessages.fulfilled,
            (state, action: PayloadAction<any>) => {
               state.loading = false
               state.likedMessages = state.likedMessages.filter(
                  msg => !state.selectedLikedMessageIds.includes(msg.id)
               )
            }
         )
         .addCase(
            removeLikedMessages.rejected,
            (state, action: PayloadAction<any>) => {
               state.loading = false
               state.error = action.payload
            }
         )
   },
})

export const {
   selectLikedMessage,
   removeItemFromSelectedLikedMessageIds,
   addItemToSelectedLikedMessageIds,
   clearSelectedLikedMessageIds,
} = likedSlice.actions

export const getSelectedLikedMessage = createSelector(
   (state: IGlobalState) => state,
   (state: IGlobalState) => state.liked.selectedLikedMessage
)

export const getSelectedLikedMessageIds = createSelector(
   (state: IGlobalState) => state,
   (state: IGlobalState) => state.liked.selectedLikedMessageIds
)

export const getSelectedLikedMessageId = createSelector(
   (state: IGlobalState) => state,
   (state: IGlobalState) => state.liked.selectedLikedMessage.id
)
export const getLikedMessageIds = createSelector(
   (state: IGlobalState) => state,
   (state: IGlobalState) => state.liked.likedMessageIds
)
export const getLikedMessages = createSelector(
   (state: IGlobalState) => state,
   (state: IGlobalState) => state.liked.likedMessages
)

export default likedSlice.reducer
