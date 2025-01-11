import api from '../apiService'
import { SubscriptionType } from '../../models/storeModels/ISubscriptionState'

export const updateSubscription = async data => {
   try {
      const response = await api.put('/subscription', data)
      return response.data
   } catch (e) {
      console.error('Error updating subscription:', e)
      return await Promise.reject(e)
   }
}

export const renewSubscription = async () => {
   try {
      const response = await api.post('/subscription/renew')
      return response.data
   } catch (e) {
      console.error('Error renewing subscription:', e)
      return await Promise.reject(e)
   }
}

export const cancelSubscription = async () => {
   try {
      const response = await api.delete('/subscription')
      return response.data
   } catch (e) {
      console.error('Error canceling subscription:', e)
      return await Promise.reject(e)
   }
}

export const createSubscription = async (
   subscriptionType: SubscriptionType
) => {
   try {
      const response = await api.post('/subscription', { subscriptionType })
      return response.data
   } catch (e) {
      console.error('Error creating subscription:', e)
      return await Promise.reject(e)
   }
}

export const getSubscription = async () => {
   try {
      const response = await api.get('/subscription')
      return response.data
   } catch (e) {
      console.error('Error fetching subscription:', e)
      return await Promise.reject(e)
   }
}
