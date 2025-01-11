import api from '../apiService'
import { PointsPurchaseOption } from '../../models/storeModels/IPointsState'

export const fetchPoints = async () => {
   try {
      const response = await api.get('/points/balance')
      return response.data
   } catch (e) {
      console.error('Error fetching points balance:', e)
      return await Promise.reject(e)
   }
}

export const purchasePoints = async (pointsType: PointsPurchaseOption) => {
   try {
      const response = await api.post('/points/purchase', { pointsType })
      return response.data
   } catch (e) {
      console.error('Error purchasing points:', e)
      return await Promise.reject(e)
   }
}
