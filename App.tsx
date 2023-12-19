// App.tsx
import React, { useEffect, useState } from 'react'
import { StatusBar } from 'expo-status-bar'
import { Provider as PaperProvider } from 'react-native-paper'
import { NavigationContainer } from '@react-navigation/native'
import AppNavigator from './navigation/AppNavigator'
import theme from './theme'
import SplashScreen from './screens/SplashScreen'

export default function App() {
   const [isLoading, setIsLoading] = useState(true)

   useEffect(() => {
      // here initialization code
      setTimeout(() => {
         setIsLoading(false)
      }, 2000) // use real logic instead
   }, [])

   if (isLoading) {
      return <SplashScreen />
   }

   return (
      <PaperProvider theme={theme}>
         <NavigationContainer>
            <AppNavigator />
         </NavigationContainer>
         <StatusBar style="auto" />
      </PaperProvider>
   )
}
