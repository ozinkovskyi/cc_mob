import React from 'react'
import { createNativeStackNavigator } from '@react-navigation/native-stack'
import HomeScreen from '../screens/Home'
import DetailsScreen from '../screens/Details'
import RegisterScreen from '../screens/RegisterScreen'
import LoginScreen from '../screens/LoginScreen'
import theme from '../theme'

const Stack = createNativeStackNavigator()

const AppNavigator = () => {
   return (
      <Stack.Navigator initialRouteName="Login">
         <Stack.Screen name="Login" component={LoginScreen} />
         <Stack.Screen name="Register" component={RegisterScreen} />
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
