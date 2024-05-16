export interface ILikedState {
   likedMessages: ILikedMessage[]
   selectedLikedMessage: ILikedMessage | null
   selectedLikedMessageIds: string[]
   loading: boolean
   error: object | null
}

export interface IAddLikedMessageParams {
   conversationId: string
   messageId: string
}

export interface ILikedMessage {
   id: string
   user_id: string
   conversation_id: string
   text: string
   createdAt: string
   updatedAt: string
   interlocutor_name: string
}
