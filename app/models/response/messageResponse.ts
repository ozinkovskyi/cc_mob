export interface IAddMessageParams {
   conversationId: string
   text: string
}

export interface IRemoveMessageResponse {
   conversationId: string
   messageId: string
}

export interface IRemoveMessageParams {
   messageId: string
   message: string
}

export interface IGetMessagesParams {
   conversation_id: string
}
