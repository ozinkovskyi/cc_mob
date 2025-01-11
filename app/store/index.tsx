import { AnyAction, combineReducers, configureStore } from '@reduxjs/toolkit'
import userSlice from './slices/userSlice'
import profileSlice from './slices/profileSlice'
import { IGlobalState } from '../models/storeModels'
import settingsSlice from './slices/settingsSlice'
import searchSlice from './slices/searchSlice'
import passSlice from './slices/passSlice'
import messageSlice from './slices/messageSlice'
import conversationSlice from './slices/conversationSlice'
import modalSlice from './slices/modalSlice.ts'
import likedSlice from './slices/likedSlice'
import reportSlice from './slices/reportSlice'
import subscriptionSlice from './slices/subscriptionSlice'
import pointsSlice from './slices/pointsSlice'

const reducers = combineReducers({
   user: userSlice,
   profile: profileSlice,
   conversation: conversationSlice,
   liked: likedSlice,
   message: messageSlice,
   password: passSlice,
   search: searchSlice,
   settings: settingsSlice,
   modal: modalSlice,
   report: reportSlice,
   subscription: subscriptionSlice,
   points: pointsSlice,
})

const rootReducer = (
   state: IGlobalState | undefined,
   action: AnyAction
): IGlobalState => {
   if (action.type === 'user/logout') {
      // Reset state on logout
      return reducers(undefined, action)
   }
   return reducers(state, action)
}

const store = configureStore({
   reducer: rootReducer,
   devTools: true,
   middleware: getDefaultMiddleware =>
      getDefaultMiddleware({
         serializableCheck: {
            // Ignore actions with these action types
            ignoredActions: [
               'modal/openModal',
               'profile/setOnSubmitCallback',
               'report/setOnSubmitCallback',
               'password/setOnSubmitCallback',
               'conversation/setOnSubmitCallback',
               'subscription/setOnSubmitCallback',
            ],
            // Ignore these paths in the state
            ignoredPaths: [
               'modal.onPress',
               'profile.callback',
               'report.callback',
               'password.callback',
               'conversation.callback',
               'subscription.callback',
            ],
         },
      }),
})

export type AppDispatch = typeof store.dispatch
export type RootState = ReturnType<typeof store.getState>
export default store
