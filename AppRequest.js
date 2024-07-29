import { Platform } from 'react-native'
import * as Notifications from 'expo-notifications'

// Function to request Notification permissions
export const requestNotificationPermission = async () => {
   try {
      // Check existing permission status
      const { status: existingStatus } =
         await Notifications.getPermissionsAsync()
      let finalStatus = existingStatus.status

      // If not granted, ask for permission
      if (existingStatus.status !== 'granted') {
         const { status } = await Notifications.requestPermissionsAsync()
         finalStatus = status
      }

      console.log('Notification Permission Status:', finalStatus)

      if (finalStatus !== 'granted') {
         alert('Failed to get push token for push notification!')
         return
      }

      // Get the token that uniquely identifies this device
      const token = (await Notifications.getExpoPushTokenAsync()).data
      console.log('Expo Push Token:', token)
   } catch (error) {
      console.error('Error requesting notification permission:', error)
   }
}

// Combined function to request both permissions
export const requestPermissions = async () => {
   if (Platform.OS === 'ios') {
      // Add logic for App Tracking Transparency if you need to handle it differently.
      console.log(
         'ATT permission cannot be handled directly with expo-permissions'
      )
      // requestTrackingPermission(); // Implement this if you handle it manually or after ejecting
   }
   await requestNotificationPermission()
}
