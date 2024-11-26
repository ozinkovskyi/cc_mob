import React, { useEffect, useState } from 'react'
import { StatusBar } from 'expo-status-bar'
import { Provider as PaperProvider } from 'react-native-paper'
import { NavigationContainer } from '@react-navigation/native'
import AppNavigator from './app/navigation/AppNavigator'
import { Provider } from 'react-redux'
import theme from './theme'
import store from './app/store'
import { SafeAreaProvider } from 'react-native-safe-area-context'
import { useFonts } from 'expo-font'
import * as SplashScreen from 'expo-splash-screen'
import ToastMessage from './app/components/ToastMessage/ToastMessage'
import GlobalModal from './app/components/Modals'
import { I18nextProvider } from 'react-i18next'
import i18n from './app/utils/i18n/i18n'
import NotificationService from './app/utils/notifications/NotificationService'
import { AppState } from 'react-native'

SplashScreen.preventAutoHideAsync()
   .then(result =>
      console.log(`SplashScreen.preventAutoHideAsync() succeeded: ${result}`)
   )
   .catch(console.warn)

export default function App() {
   const [appIsReady, setAppIsReady] = useState<boolean>(false)
   const [fontsLoaded] = useFonts({
      'Manrope-Regular': require('./app/assets/fonts/Manrope-Regular.ttf'),
      'Manrope-Medium': require('./app/assets/fonts/Manrope-Medium.ttf'),
      'Manrope-SemiBold': require('./app/assets/fonts/Manrope-SemiBold.ttf'),
      'Manrope-Bold': require('./app/assets/fonts/Manrope-Bold.ttf'),
      'Manrope-ExtraBold': require('./app/assets/fonts/Manrope-ExtraBold.ttf'),
   })

   useEffect(() => {
      if (fontsLoaded) {
         setAppIsReady(true)
         setTimeout(() => SplashScreen.hideAsync(), 500)
      }
   }, [fontsLoaded])

   useEffect(() => {
      // Request notification permissions on app load
      NotificationService.requestPermissions()

      // Save interaction time on app load
      NotificationService.saveLastInteraction()

      // Periodically check for inactivity
      const interval = setInterval(
         () => {
            NotificationService.checkInactivity()
         },
         60 * 60 * 1000
      ) // Every hour

      // Handle app state changes to track when user interacts with the app
      const subscription = AppState.addEventListener('change', nextAppState => {
         if (nextAppState === 'active') {
            NotificationService.saveLastInteraction()
         }
      })

      return () => {
         clearInterval(interval) // Cleanup interval
         subscription.remove() // Cleanup app state listener
      }
   }, [])

   if (!appIsReady) return null

   return (
      <Provider store={store}>
         <PaperProvider theme={theme}>
            <I18nextProvider i18n={i18n} defaultNS={'translation'}>
               <NavigationContainer>
                  <SafeAreaProvider>
                     <AppNavigator />
                     <StatusBar style="auto" />
                  </SafeAreaProvider>
               </NavigationContainer>
               <ToastMessage />
               <StatusBar style="auto" />
               <GlobalModal />
            </I18nextProvider>
         </PaperProvider>
      </Provider>
   )
}
