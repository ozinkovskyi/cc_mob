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
      const { name, description } = interlocutor
      return api.get('/conversation/options', {
         params: { name, ...(description && { description }) },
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
   return api.get('/conversation')
}

export const deleteConversation = (id: string) => {
   return api.delete('/conversation', { data: { id } })
}
