import { createSelector, createSlice, PayloadAction } from '@reduxjs/toolkit'
import { IConversation } from '../../models/storeModels/IConveration'
import { ISearchState } from '../../models/storeModels/ISearch'
import { IGlobalState } from '../../models/storeModels'

const initialState: ISearchState = {
   searchText: '',
   filteredConversationList: [],
   isSearch: false,
}

const searchSlice = createSlice({
   name: 'search',
   initialState,
   reducers: {
      toggleSearch: (state, action: PayloadAction<boolean>) => {
         state.isSearch = action.payload
         state.searchText = initialState.searchText
      },
      updateSearchText: (state, action: PayloadAction<string>) => {
         state.searchText = action.payload
      },
      setFilteredConversationList: (
         state,
         action: PayloadAction<IConversation[]>
      ) => {
         state.filteredConversationList = action.payload
      },
   },
})

export const { toggleSearch, updateSearchText, setFilteredConversationList } =
   searchSlice.actions

export const getIsSearch = createSelector(
   (state: IGlobalState) => state,
   (state: IGlobalState) => state.search.isSearch
)

export const getSearchText = createSelector(
   (state: IGlobalState) => state,
   (state: IGlobalState) => state.search.searchText
)

export const getConversationFilteredList = createSelector(
   (state: IGlobalState) => state,
   (state: IGlobalState) => state.search.filteredConversationList
)

export default searchSlice.reducer
