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
   likedMessages: [
      {
         conversation_id: '85f49035-68dd-48da-bac6-755fc437fc40',
         createdAt: '2024-05-14T21:56:05.598Z',
         id: 'b8e85bbe-b819-4275-8c38-6aabb9634dc3',
         text: 'He who cannot be a good follower cannot be a good leader',
         updatedAt: '2024-05-14T21:56:05.598Z',
         user_id: 'c27e4746-ae97-48f9-a68b-66690910c043',
         interlocutor_name: 'Dasha',
      },
      {
         conversation_id: '85f49035-68dd-48da-bac6-755fc437fc40',
         createdAt: '2024-05-14T21:56:07.689Z',
         id: '4a3c1d0c-0a49-40fa-bc9e-6b501551532d',
         text: 'He who cannot be a good follower cannot be a good leader. He who cannot be a good follower cannot be a good leader. He who cannot be a good follower cannot be a good leader.He who cannot be a good follower cannot be a good leader. He who cannot be a good follower cannot be a good leader',
         updatedAt: '2024-05-14T21:56:07.689Z',
         user_id: 'c27e4746-ae97-48f9-a68b-66690910c043',
         interlocutor_name: 'Aristotele',
      },
      {
         conversation_id: '85f49035-68dd-48da-bac6-755fc437fc40',
         createdAt: '2024-05-15T17:18:57.961Z',
         id: 'b60b5556-bebf-418d-9c80-bcddcecf7ef3',
         text: 'He who cannot be a good follower cannot be a good leader 1',
         updatedAt: '2024-05-15T17:18:57.961Z',
         user_id: 'c27e4746-ae97-48f9-a68b-66690910c043',
         interlocutor_name: 'Aristotele',
      },
   ],
   selectedLikedMessageIds: [],
   selectedLikedMessage: {
      id: '',
      user_id: '',
      conversation_id: 'string',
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
   async ({ conversationId, messageId }: IAddLikedMessageParams) => {
      try {
         const response = await postLiked(conversationId, messageId)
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

export const { selectLikedMessage } = likedSlice.actions

export const getSelectedMessage = createSelector(
   (state: IGlobalState) => state,
   (state: IGlobalState) => state.liked.selectedLikedMessage
)
export const getLikedMessages = createSelector(
   (state: IGlobalState) => state,
   (state: IGlobalState) => state.liked.likedMessages
)

export default likedSlice.reducer
