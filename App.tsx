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
import Splash from './app/screens/Splash/Splash'
import ToastMessage from './app/components/ToastMessage/ToastMessage'
import GlobalModal from './app/components/Modals'

export default function App() {
   const [isLoading, setIsLoading] = useState<boolean>(true)
   const [fontsLoaded] = useFonts({
      'Manrope-Regular': require('./app/assets/fonts/Manrope-Regular.ttf'),
      'Manrope-Medium': require('./app/assets/fonts/Manrope-Medium.ttf'),
      'Manrope-SemiBold': require('./app/assets/fonts/Manrope-SemiBold.ttf'),
      'Manrope-Bold': require('./app/assets/fonts/Manrope-Bold.ttf'),
   })

   useEffect(() => {
      if (fontsLoaded) {
         setIsLoading(false)
      }
   }, [fontsLoaded])

   if (isLoading || !fontsLoaded) {
      return <Splash />
   }

   return (
      <Provider store={store}>
         <PaperProvider theme={theme}>
            <NavigationContainer>
               <SafeAreaProvider>
                  <AppNavigator />
                  <StatusBar style="auto" />
               </SafeAreaProvider>
            </NavigationContainer>
            <ToastMessage />
            <StatusBar style="auto" />
            <GlobalModal />
         </PaperProvider>
      </Provider>
   )
}
