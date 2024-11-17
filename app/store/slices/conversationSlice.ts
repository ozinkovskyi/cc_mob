import {
   ConversationLoadingStatus,
   FAILED,
   IConversation,
   IConversationState,
   IDLE,
   IInterlocutorOption,
   IInterlocutorOptionResponse,
   IPinProps,
   LOADING,
   SUCCEEDED,
} from '../../models/storeModels/IConveration'
import {
   createConversation,
   deleteConversation,
   deleteConversations,
   getAllConversations,
   getInterlocutorsOptions,
   getPreferenceOptions,
   postPinConversation,
   unPinConversation,
} from '../../services/api/conversationApi'
import {
   createAsyncThunk,
   createSelector,
   createSlice,
   PayloadAction,
} from '@reduxjs/toolkit'
import { IGlobalState } from '../../models/storeModels'
import { ERR_MESSAGES } from '../../../constants'

const initInterlocutor = {
   name: '',
   description: '',
   id: '',
}

const initialState: IConversationState & ConversationLoadingStatus = {
   options: [],
   selectedInterlocutor: initInterlocutor,
   list: [],
   fetchStatus: IDLE,
   addStatus: IDLE,
   deleteStatus: IDLE,
   loading: false,
   error: null,
   pinnedConversation: null,
   isEdit: false,
   selectedConversationIds: [],
   selectedConversation: {
      id: '',
      user_id: '',
      interlocutor: { name: '', img: '' },
      createdAt: '',
      updatedAt: '',
      isPinned: false,
      latestMessage: {
         id: '',
         text: '',
         createdAt: '',
         updatedAt: '',
         role: 'system',
      },
   },
   prevConversationId: '',
   backToList: true,
   isDisabled: true,
   callback: null,
}

export const fetchConversations = createAsyncThunk(
   'conversation/fetchConversations',
   async () => {
      const response = await getAllConversations()
      return response.data
   }
)

export const getConversationsOptions = createAsyncThunk(
   'conversation/getConversationsOptions',
   async (interlocutor: IInterlocutorOptionResponse, { rejectWithValue }) => {
      try {
         const response = await getInterlocutorsOptions(interlocutor)
         return response.data
      } catch (e: any) {
         if (e.response?.data?.message === ERR_MESSAGES.VIOLATED_ERROR) {
            return rejectWithValue(e.response.data.message)
         }

         if (e.status === 400) {
            return rejectWithValue(e.data.message)
         }

         if (e instanceof Error) {
            return rejectWithValue(e.message)
         }
         return rejectWithValue('An unknown error occurred')
      }
   }
)

export const getConversationPreferenceOptions = createAsyncThunk(
   'conversation/getConversationPreferenceOptions',
   async (
      {
         preference,
         userLanguage,
      }: { preference: string[]; userLanguage: string },
      { rejectWithValue }
   ) => {
      try {
         const response = await getPreferenceOptions(preference, userLanguage)
         return response.data
      } catch (e: any) {
         if (e.response && e.response.status === 400) {
            return rejectWithValue(e.response.data.message)
         }

         if (e instanceof Error) {
            return rejectWithValue(e.message)
         }
         return rejectWithValue('An unknown error occurred')
      }
   }
)

export const addConversation = createAsyncThunk(
   'conversation/addConversation',
   async (interlocutor: IInterlocutorOption, { rejectWithValue }) => {
      try {
         const response = await createConversation(interlocutor)
         return response.data
      } catch (e: any) {
         if (e.status === 400) {
            return rejectWithValue(e.data.message)
         }

         if (e instanceof Error) {
            return rejectWithValue(e.message)
         }
         return rejectWithValue('An unknown error occurred')
      }
   }
)

export const pinConversation = createAsyncThunk(
   'conversation/pinConversation',
   async (data: IPinProps, { rejectWithValue }) => {
      try {
         const response = await postPinConversation(data)
         return response.data
      } catch (e: any) {
         if (e.status === 400) {
            return rejectWithValue(e.data.message)
         }

         if (e instanceof Error) {
            return rejectWithValue(e.message)
         }
         return rejectWithValue('An unknown error occurred')
      }
   }
)

export const unpinConversation = createAsyncThunk(
   'conversation/unpinConversation',
   async (id: string, { rejectWithValue }) => {
      try {
         const response = await unPinConversation(id)
         return response.data
      } catch (e: any) {
         if (e.status === 400) {
            return rejectWithValue(e.data.message)
         }

         if (e instanceof Error) {
            return rejectWithValue(e.message)
         }
         return rejectWithValue('An unknown error occurred')
      }
   }
)

export const removeConversation = createAsyncThunk(
   'conversation/removeConversation',
   async (conversationId: string) => {
      const response = await deleteConversation(conversationId)
      return response.data
   }
)

export const removeConversations = createAsyncThunk(
   'conversation/removeConversations',
   async (data: string[]) => {
      const response = await deleteConversations(data)
      return response.data
   }
)

const conversationSlice = createSlice({
   name: 'conversation',
   initialState,
   reducers: {
      toggleIsEdit: (state, action: PayloadAction<boolean>) => {
         state.isEdit = action.payload
      },
      removeItemFromSelectedConversationIds: (
         state,
         action: PayloadAction<string>
      ) => {
         state.selectedConversationIds = state.selectedConversationIds.filter(
            item => item !== action.payload
         )
      },
      addItemToSelectedConversationIds: (
         state,
         action: PayloadAction<string>
      ) => {
         state.selectedConversationIds.push(action.payload)
      },
      clearSelectedConversationIds: state => {
         state.selectedConversationIds = []
      },
      removeSelectedInterlocutor: (state, action: PayloadAction<any>) => {
         state.options = action.payload
      },
      removeInterlocutorsOptions: (state, action: PayloadAction<any>) => {
         state.options = action.payload
         state.selectedInterlocutor = initInterlocutor
      },
      selectPinnedConversation: (
         state,
         action: PayloadAction<IConversation>
      ) => {
         state.pinnedConversation = action.payload
      },
      selectConversation: (state, action: PayloadAction<IConversation>) => {
         state.selectedConversation = action.payload
      },
      selectInterlocutor: (
         state,
         action: PayloadAction<IInterlocutorOption>
      ) => {
         state.selectedInterlocutor = action.payload
      },
      moveBackToList: (state, action: PayloadAction<boolean>) => {
         state.backToList = action.payload
      },
      setPrevConversationId: (state, action: PayloadAction<string>) => {
         state.prevConversationId = action.payload
      },
      setOnSubmitCallback: (state, action: PayloadAction<any>) => {
         state.callback = action.payload
      },
      setIsDisabled: (state, action: PayloadAction<boolean>) => {
         state.isDisabled = action.payload
      },
      clearError: state => {
         state.error = null
      },
   },
   extraReducers: builder => {
      builder
         .addCase(fetchConversations.pending, state => {
            state.loading = true
            state.fetchStatus = LOADING
            state.error = null
         })
         .addCase(
            fetchConversations.fulfilled,
            (state, action: PayloadAction<any>) => {
               state.loading = false
               state.fetchStatus = SUCCEEDED
               state.list = action.payload
               if (action.payload[0]?.isPinned) {
                  state.pinnedConversation = action.payload[0]
               }
            }
         )
         .addCase(
            fetchConversations.rejected,
            (state, action: PayloadAction<any>) => {
               state.loading = false
               state.fetchStatus = FAILED
               state.error = action.payload
            }
         )

         .addCase(addConversation.pending, state => {
            state.loading = true
            state.error = null
            state.addStatus = LOADING
         })
         .addCase(
            addConversation.fulfilled,
            (state, action: PayloadAction<any>) => {
               state.loading = false
               state.addStatus = SUCCEEDED
               state.list.push(action.payload)
            }
         )
         .addCase(
            addConversation.rejected,
            (state, action: PayloadAction<any>) => {
               state.loading = false
               state.addStatus = FAILED
               state.error = action.payload
            }
         )
         .addCase(getConversationsOptions.pending, state => {
            state.loading = true
            state.addStatus = LOADING
            state.error = null
         })
         .addCase(
            getConversationsOptions.fulfilled,
            (state, action: PayloadAction<any>) => {
               state.loading = false
               state.addStatus = SUCCEEDED
               state.options = [...action.payload]
            }
         )
         .addCase(
            getConversationsOptions.rejected,
            (state, action: PayloadAction<any>) => {
               state.loading = false
               state.addStatus = FAILED
               state.error = action.payload
               state.options = []
            }
         )
         .addCase(getConversationPreferenceOptions.pending, state => {
            state.loading = true
            state.addStatus = LOADING
            state.error = null
         })
         .addCase(
            getConversationPreferenceOptions.fulfilled,
            (state, action: PayloadAction<any>) => {
               const options = action.payload.reduce(
                  (acc, interest) => acc.concat(interest.options),
                  []
               )
               state.loading = false
               state.addStatus = SUCCEEDED
               state.options = [...options]
            }
         )
         .addCase(
            getConversationPreferenceOptions.rejected,
            (state, action: PayloadAction<any>) => {
               state.loading = false
               state.addStatus = FAILED
               state.error = action.payload
               state.options = []
            }
         )
         .addCase(pinConversation.pending, state => {
            state.loading = true
            state.error = null
            state.addStatus = LOADING
         })
         .addCase(
            pinConversation.fulfilled,
            (state, action: PayloadAction<any>) => {
               const { pinnedConversation, list } = action.payload || {}
               state.loading = false
               state.addStatus = SUCCEEDED
               state.pinnedConversation = pinnedConversation
               state.list = list
            }
         )
         .addCase(
            pinConversation.rejected,
            (state, action: PayloadAction<any>) => {
               state.loading = false
               state.addStatus = FAILED
               state.error = action.payload
               state.pinnedConversation = null
            }
         )
         .addCase(unpinConversation.pending, state => {
            state.loading = true
            state.error = null
            state.addStatus = LOADING
         })
         .addCase(
            unpinConversation.fulfilled,
            (state, action: PayloadAction<any>) => {
               state.loading = false
               state.addStatus = SUCCEEDED
               state.pinnedConversation = null
               state.list = action.payload.list
            }
         )
         .addCase(
            unpinConversation.rejected,
            (state, action: PayloadAction<any>) => {
               state.loading = false
               state.addStatus = FAILED
               state.error = action.payload
               state.pinnedConversation = null
            }
         )
         .addCase(removeConversation.pending, state => {
            state.loading = true
            state.error = null
            state.deleteStatus = LOADING
         })
         .addCase(
            removeConversation.fulfilled,
            (state, action: PayloadAction<any>) => {
               state.loading = false
               state.deleteStatus = SUCCEEDED
               state.list = state.list.filter(
                  ({ interlocutor: { name } }) =>
                     name !== state.selectedInterlocutor.name
               )
            }
         )
         .addCase(
            removeConversation.rejected,
            (state, action: PayloadAction<any>) => {
               state.loading = false
               state.deleteStatus = FAILED
               state.error = action.payload
            }
         )
         .addCase(removeConversations.pending, state => {
            state.loading = true
            state.error = null
            state.deleteStatus = LOADING
         })
         .addCase(
            removeConversations.fulfilled,
            (state, action: PayloadAction<IConversation[]>) => {
               state.loading = false
               state.deleteStatus = SUCCEEDED
               state.list = state.list.filter(
                  conversation =>
                     !state.selectedConversationIds.includes(conversation.id)
               )
            }
         )
         .addCase(
            removeConversations.rejected,
            (state, action: PayloadAction<any>) => {
               state.loading = false
               state.deleteStatus = FAILED
               state.error = action.payload
            }
         )
   },
})
export const {
   toggleIsEdit,
   addItemToSelectedConversationIds,
   removeItemFromSelectedConversationIds,
   clearSelectedConversationIds,
   selectPinnedConversation,
   selectInterlocutor,
   setIsDisabled,
   setOnSubmitCallback,
   clearError,
   removeSelectedInterlocutor,
   selectConversation,
   moveBackToList,
   setPrevConversationId,
   removeInterlocutorsOptions,
} = conversationSlice.actions

export const getIsEdit = createSelector(
   (state: IGlobalState) => state,
   (state: IGlobalState) => state.conversation.isEdit
)

export const getConversationsList = createSelector(
   (state: IGlobalState) => state,
   (state: IGlobalState) => state.conversation.list
)

export const getOptionsList = createSelector(
   (state: IGlobalState) => state,
   (state: IGlobalState) => state.conversation.options
)
export const getSelectedConversationIds = createSelector(
   (state: IGlobalState) => state,
   (state: IGlobalState) => state.conversation.selectedConversationIds
)
export const getPinnedConversation = createSelector(
   (state: IGlobalState) => state,
   (state: IGlobalState) => state.conversation.pinnedConversation
)
export const getSelectedConversation = createSelector(
   (state: IGlobalState) => state,
   (state: IGlobalState) => state.conversation.selectedConversation
)

export const getPrevConversationId = createSelector(
   (state: IGlobalState) => state,
   (state: IGlobalState) => state.conversation.prevConversationId
)

export const getBackToList = createSelector(
   (state: IGlobalState) => state,
   (state: IGlobalState) => state.conversation.backToList
)

export const selectInterlocutorsOptions = createSelector(
   (state: IGlobalState) => state,
   (state: IGlobalState) => state.conversation.options
)

export const getSelectedInterlocutor = createSelector(
   (state: IGlobalState) => state,
   (state: IGlobalState) => state.conversation.selectedInterlocutor
)

export const getSelectedInterlocutorName = createSelector(
   (state: IGlobalState) => state,
   (state: IGlobalState) => state.conversation.selectedInterlocutor.name
)
export const getSelectedInterlocutorId = createSelector(
   (state: IGlobalState) => state,
   (state: IGlobalState) => state.conversation.selectedInterlocutor.id
)

export const selectConversationLoading = (state: IGlobalState) =>
   state.conversation.loading

export const selectCreateConversationIsDisabled = (state: IGlobalState) =>
   state.conversation.isDisabled

export const selectConversationCallback = (state: IGlobalState) =>
   state.conversation.callback

export const selectConversationError = (state: IGlobalState) =>
   state.conversation.error

export default conversationSlice.reducer
