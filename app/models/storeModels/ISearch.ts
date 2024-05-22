import { IConversation } from './IConveration'

export interface ISearchState {
   searchText: string
   filteredConversationList: IConversation[]
   isSearch: boolean
}
