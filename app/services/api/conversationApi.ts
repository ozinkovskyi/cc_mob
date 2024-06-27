import {
   IInterlocutorOption,
   IInterlocutorOptionResponse,
   IPinProps,
} from '../../models/storeModels/IConveration'
import api from '../apiService'

export const getInterlocutorsOptions = async (
   interlocutor: IInterlocutorOptionResponse
) => {
   try {
      const { name, description, userLanguage } = interlocutor
      return await api.get('/conversation/options', {
         params: {
            name,
            ...(description && { description }),
            ...(userLanguage && { userLanguage }),
         },
      })
   } catch (e) {
      throw e
   }
}

export const getPreferenceOptions = async (
   preference: string[],
   userLanguage: string
) => {
   try {
      return await api.get('/conversation/preference', {
         params: { preference, userLanguage },
      })
   } catch (e) {
      throw e
   }
}

export const createConversation = async (interlocutor: IInterlocutorOption) => {
   try {
      return await api.post('/conversation', { interlocutor })
   } catch (e) {
      throw e
   }
}

export const postPinConversation = async (data: IPinProps) => {
   try {
      return await api.put('/conversation/pin', data)
   } catch (e) {
      throw e
   }
}

export const unPinConversation = async (id: string) => {
   try {
      return await api.put('/conversation/unpin', { id })
   } catch (e) {
      throw e
   }
}

export const getAllConversations = async () => {
   try {
      return await api.get('/conversation')
   } catch (e) {
      throw e
   }
}

export const deleteConversation = async (id: string) => {
   try {
      return await api.delete('/conversation', { data: { id } })
   } catch (e) {
      throw e
   }
}

export const deleteConversations = async (conversationIds: string[]) => {
   try {
      return await api.delete('/conversation/multiple', {
         data: { conversationIds },
      })
   } catch (e) {
      throw e
   }
}
