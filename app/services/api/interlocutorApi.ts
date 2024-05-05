import api from '../apiService'

export const generateAIResponse = async (
   conversationId: string,
   text: string
) => {
   try {
      return await api.post('/interlocutor', {
         text,
         conversation_id: conversationId,
      })
   } catch (e) {
      throw e
   }
}
