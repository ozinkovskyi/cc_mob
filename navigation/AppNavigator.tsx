import React from 'react'
import { createNativeStackNavigator } from '@react-navigation/native-stack'
import HomeScreen from '../screens/Home'
import DetailsScreen from '../screens/Details'
import theme from '../theme'

const Stack = createNativeStackNavigator()

const AppNavigator = () => {
   return (
      <Stack.Navigator initialRouteName="Home">
         <Stack.Screen
            name="Home"
            component={HomeScreen}
            options={{ headerShown: false }}
         />
         <Stack.Screen
            name="Details"
            component={DetailsScreen}
            options={{
               title: 'Details',
               headerStyle: {
                  backgroundColor: `${theme.colors.backdrop}`,
               },
               headerTintColor: '#fff',
               headerTitleStyle: {
                  fontWeight: 'bold',
               },
            }}
         />
      </Stack.Navigator>
   )
}

export default AppNavigator
