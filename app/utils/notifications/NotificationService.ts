import * as Notifications from 'expo-notifications'
import AsyncStorage from '@react-native-async-storage/async-storage'

class NotificationService {
   private static INACTIVITY_TIME_KEY = 'lastInteractionTime'
   private static INACTIVITY_NOTIFICATION_SENT = 'inactivityNotificationSent'

   static async requestPermissions(): Promise<void> {
      try {
         const { status: existingStatus } =
            await Notifications.getPermissionsAsync()
         let finalStatus = existingStatus

         if (existingStatus !== 'granted') {
            const { status } = await Notifications.requestPermissionsAsync()
            finalStatus = status
         }
         console.log('Notification Permission Status:', finalStatus)

         if (finalStatus !== 'granted') {
            alert('Failed to get push token for push notification!')
            return
         }

         const token = (await Notifications.getExpoPushTokenAsync()).data
         console.log('Expo Push Token:', token)
      } catch (error) {
         console.error('Error requesting notification permission:', error)
      }
   }

   static async saveLastInteraction(): Promise<void> {
      const now = new Date().toISOString()
      await AsyncStorage.setItem(this.INACTIVITY_TIME_KEY, now)
      await this.resetInactivityFlag() // Reset notification flag
   }

   static async checkInactivity(): Promise<void> {
      try {
         const lastInteractionTime = await AsyncStorage.getItem(
            this.INACTIVITY_TIME_KEY
         )
         const notificationSent = await AsyncStorage.getItem(
            this.INACTIVITY_NOTIFICATION_SENT
         )

         if (lastInteractionTime) {
            const lastTime = new Date(lastInteractionTime)
            const now = new Date()
            const daysSinceLastInteraction =
               (now.getTime() - lastTime.getTime()) / (1000 * 60 * 60 * 24) // Difference in days

            // Send notification if the user has been inactive for 7+ days and notification hasn't been sent
            if (daysSinceLastInteraction >= 7 && !notificationSent) {
               await this.scheduleInactivityNotification()
               await AsyncStorage.setItem(
                  this.INACTIVITY_NOTIFICATION_SENT,
                  'true'
               )
            }
         }
      } catch (error) {
         console.error('Error checking inactivity:', error)
      }
   }

   static async resetInactivityFlag(): Promise<void> {
      try {
         await AsyncStorage.removeItem(this.INACTIVITY_NOTIFICATION_SENT)
      } catch (error) {
         console.error('Error resetting inactivity flag:', error)
      }
   }

   private static async scheduleInactivityNotification(): Promise<void> {
      try {
         // Calculate the next 19:00 in local time
         const now = new Date()
         const targetTime = new Date()
         targetTime.setHours(19, 0, 0, 0) // Set time to 19:00

         // If it's already past 19:00 today, schedule for tomorrow
         if (now.getTime() > targetTime.getTime()) {
            targetTime.setDate(targetTime.getDate() + 1)
         }

         // Calculate the trigger time
         const timeUntil7PM = targetTime.getTime() - now.getTime()

         // Schedule the notification
         await Notifications.scheduleNotificationAsync({
            content: {
               title: 'Your next great conversation awaits! 💬',
               body: 'It’s been a while since we saw you in Be > Closer. Start a new, exciting conversation and connect like never before!',
               data: { screen: 'NewConversation' }, // Redirect user to the conversation creation screen
            },
            trigger: {
               seconds: Math.round(timeUntil7PM / 1000), // Convert milliseconds to seconds
            },
         })

         console.log(`Notification scheduled for 19:00 local time.`)
      } catch (error) {
         console.error('Failed to schedule notification:', error)
      }
   }
}

export default NotificationService
