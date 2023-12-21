import React, { useEffect, useState } from 'react'
import { StatusBar } from 'expo-status-bar'
import { Provider as PaperProvider } from 'react-native-paper'
import { NavigationContainer } from '@react-navigation/native'
import AppNavigator from './app/navigation/AppNavigator'
import { Provider } from 'react-redux'
import theme from './theme'
import store from './app/store'
import { SafeAreaProvider } from 'react-native-safe-area-context'
import Splash from './app/screens/Splash/Splash'

export default function App() {
   const [isLoading, setIsLoading] = useState<boolean>(true)

   useEffect(() => {
      // here initialization code
      setTimeout(() => {
         setIsLoading(false)
      }, 2000) // use real logic instead
   }, [])

   if (isLoading) {
      return <Splash />
   }

   return (
      <Provider store={store}>
         <PaperProvider theme={theme}>
            <NavigationContainer>
               <SafeAreaProvider>
                  <AppNavigator />
               </SafeAreaProvider>
            </NavigationContainer>
            <StatusBar style="auto" />
         </PaperProvider>
      </Provider>
   )
}
