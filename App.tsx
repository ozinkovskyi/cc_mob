import React from 'react'
import { StatusBar } from 'expo-status-bar'
import { Provider as PaperProvider } from 'react-native-paper'
import theme from './theme'
import { NavigationContainer } from '@react-navigation/native'
import AppNavigator from './navigation/AppNavigator'

export default function App() {
   return (
      <PaperProvider theme={theme}>
         <NavigationContainer>
            <AppNavigator />
         </NavigationContainer>
         <StatusBar style="auto" />
      </PaperProvider>
   )
}
