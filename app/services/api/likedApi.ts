import api from '../apiService'

const url = '/liked'

export const postLiked = async (conversationId: string, text: string) => {
   try {
      return await api.post(url, { text, conversation_id: conversationId })
   } catch (e) {
      throw e
   }
}

export const getAllLikedMessages = async () => {
   try {
      return await api.get(url)
   } catch (e) {
      throw e
   }
}

export const deleteLikedMessage = async (messageId: string) => {
   try {
      const data = { messageId }
      return await api.delete(url, { data })
   } catch (e) {
      throw e
   }
}

export const deleteLikedMessages = async (messageIds: string[]) => {
   try {
      const data = { messageIds }
      return await api.delete(`${url}/multiple`, { data })
   } catch (e) {
      throw e
   }
}
