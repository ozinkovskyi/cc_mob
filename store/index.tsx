import { AnyAction, combineReducers, configureStore } from '@reduxjs/toolkit'
import userSlice from './slices/userSlice'
import { IGlobalState } from '../models/storeModels'

const reducers = combineReducers({
   user: userSlice,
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
})

export type AppDispatch = typeof store.dispatch
export type RootState = ReturnType<typeof store.getState>
export default store
