import { useEffect } from 'react'
import { useAppSelector } from '../../hooks'
import { selectUser } from '../../store/slices/userSlice'
import { AppState } from 'react-native'
import Analytics from '../analitycs/AnalyticsService'

const useSessionAnalytics = () => {
   const user = useAppSelector(selectUser)
   useEffect(() => {
      const handleStartSession = () => {
         if (user?.id && user?.email) {
            Analytics.startSession(user.id, user.email)
         }
      }

      const handleEndSession = async () => {
         if (user?.id && user?.email) {
            await Analytics.endSession(user.id, user.email)
         }
      }

      handleStartSession()

      const handleAppStateChange = nextAppState => {
         if (nextAppState === 'inactive' || nextAppState === 'background') {
            handleEndSession()
         } else if (nextAppState === 'active') {
            handleStartSession()
         }
      }

      const subscription = AppState.addEventListener(
         'change',
         handleAppStateChange
      )

      return () => {
         if (subscription) {
            subscription.remove()
         }
         handleEndSession()
      }
   }, [user])

   return null
}

export default useSessionAnalytics
