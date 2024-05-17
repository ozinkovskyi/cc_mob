import api from '../apiService'
import { IAddLikedMessageParams } from '../../models/storeModels/ILiked'

const url = '/liked'

export const postLiked = async (data: IAddLikedMessageParams) => {
   try {
      return await api.post(url, data)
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
