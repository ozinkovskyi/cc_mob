import React, { useEffect, useState } from 'react'
import { createNativeStackNavigator } from '@react-navigation/native-stack'
import AsyncStorage from '@react-native-async-storage/async-storage'
import { routes } from './routes'
import { SCREENS_NAME } from '../../constants'
import { isAuthenticated } from '../services/authService'
import useSessionAnalytics from '../utils/hooks/useSessionAnalytics'

const Stack = createNativeStackNavigator()

const AppNavigator: React.FC = () => {
   const [initialRoute, setInitialRoute] = useState<string | null>(null)
   useSessionAnalytics()

   useEffect(() => {
      const determineInitialRoute = async () => {
         try {
            const hasLaunched = await AsyncStorage.getItem('hasLaunched')
            const authStatus = await isAuthenticated()

            if (authStatus) {
               setInitialRoute(SCREENS_NAME.MAIN)
            } else if (hasLaunched === null) {
               await AsyncStorage.setItem('hasLaunched', 'true')
               setInitialRoute(SCREENS_NAME.GUIDED_TOUR)
            } else {
               setInitialRoute(SCREENS_NAME.HOME)
            }
         } catch (error) {
            console.error('Error determining initial route: ', error)
            setInitialRoute(SCREENS_NAME.HOME) // Fallback to HOME if there's an error
         }
      }

      determineInitialRoute()
   }, [])

   if (initialRoute === null) {
      return null
   }

   return (
      <Stack.Navigator initialRouteName={initialRoute}>
         {routes.map(route => (
            <Stack.Screen
               key={route.name}
               name={route.name}
               component={route.component}
               options={route.options}
            />
         ))}
      </Stack.Navigator>
   )
}

export default AppNavigator
