import { IConversation } from './IConveration'
import { IMessage } from './IMessage'

export interface ISearchState {
   conversationSearchText: string
   messageSearchText: string
   filteredMessageList: IMessage[]
   filteredConversationList: IConversation[]
   isSearchBar: boolean
   isMobSearch: boolean
}
