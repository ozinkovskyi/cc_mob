import { Platform } from 'react-native'
import { PERMISSIONS, request, RESULTS } from 'react-native-permissions'

const requestTrackingPermission = async () => {
   if (Platform.OS === 'ios') {
      try {
         const status = await request(PERMISSIONS.IOS.APP_TRACKING_TRANSPARENCY)
         switch (status) {
            case RESULTS.UNAVAILABLE:
               console.log(
                  'This feature is not available (on this device / in this context)'
               )
               break
            case RESULTS.DENIED:
               console.log(
                  'The permission has not been requested / is denied but requestable'
               )
               break
            case RESULTS.LIMITED:
               console.log(
                  'The permission is limited: some actions are possible'
               )
               break
            case RESULTS.GRANTED:
               console.log('The permission is granted')
               break
            case RESULTS.BLOCKED:
               console.log(
                  'The permission is denied and not requestable anymore'
               )
               break
         }
      } catch (error) {
         console.error('Error requesting tracking permission:', error)
      }
   }
}

export default requestTrackingPermission