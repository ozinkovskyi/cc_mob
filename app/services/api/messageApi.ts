import { IGetMessagesParams } from '../../models/response/messageResponse'
import api from '../apiService'

const url = '/message'

export const createMessage = async (conversationId: string, text: string) => {
   try {
      return await api.post(url, { text, conversation_id: conversationId })
   } catch (e) {
      throw e
   }
}

export const getAllMessages = async (conversationId: string) => {
   try {
      const params: IGetMessagesParams = {
         conversation_id: conversationId,
      }
      return await api.get(url, { params })
   } catch (e) {
      throw e
   }
}

export const deleteMessage = async (
   conversationId: string,
   messageId: string
) => {
   try {
      const data = { conversation_id: conversationId, id: messageId }
      return await api.delete(url, { data })
   } catch (e) {
      throw e
   }
}
