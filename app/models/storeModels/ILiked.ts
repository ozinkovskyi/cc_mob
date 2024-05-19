export interface ILikedState {
   likedMessages: ILikedMessage[]
   selectedLikedMessage: ILikedMessage | null
   likedMessageIds: string[]
   selectedLikedMessageIds: string[]
   loading: boolean
   error: object | null
}

export interface IAddLikedMessageParams {
   conversation_id: string
   message_id: string
   interlocutor_name: string
   messageCreatedAt: string
   text: string
}

export interface ILikedMessage {
   id: string
   user_id: string
   conversation_id: string
   interlocutor_name: string
   message_id: string
   messageCreatedAt: string
   text: string
   createdAt: string
   updatedAt: string
}
