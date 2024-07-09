import mixpanel from './index'
import AsyncStorage from '@react-native-async-storage/async-storage'
import { SessionEvents } from './constants'

class Analytics {
   static identify(userId: string): void {
      mixpanel.identify(userId)
   }

   static track(trackName: string, params: any): void {
      mixpanel.track(trackName, params)
   }

   static reset(): void {
      mixpanel.reset()
   }

   static startSession(userId: string, userEmail: string): void {
      const startTime = new Date().toISOString()
      AsyncStorage.setItem('sessionStartTime', startTime)
      mixpanel.track(SessionEvents.SESSION_START_TIME, {
         user_email: userEmail,
         user_id: userId,
         start_time: startTime,
      })
   }

   static async endSession(userId: string, userEmail: string): Promise<void> {
      const startTime = await AsyncStorage.getItem('sessionStartTime')
      if (startTime) {
         const endTime = new Date().toISOString()
         const sessionDuration =
            (new Date(endTime).getTime() - new Date(startTime).getTime()) / 1000

         mixpanel.track(SessionEvents.SESSION_END_TIME, {
            user_email: userEmail,
            user_id: userId,
            end_time: endTime,
         })

         mixpanel.track(SessionEvents.SESSION_DURATION, {
            user_email: userEmail,
            user_id: userId,
            duration: sessionDuration,
         })
         await AsyncStorage.removeItem('sessionStartTime')
      }
   }
}

export default Analytics
