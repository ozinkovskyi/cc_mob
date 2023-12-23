export type Role = 'user' | 'assistant' | 'system'

export interface IMessage {
   id: string
   user_id: string
   conversation_id: string
   text: string
   createdAt: string
   updatedAt: string
   role: Role
}

export interface ILatestMessage {
   id: string
   text: string
   createdAt: string
   updatedAt: string
   role: Role
}
export interface IMessageState {
   messages: IMessage[]
   loading: boolean
   interlocutorLoading: boolean
   isSearchBar: boolean
   error: string | null
}
